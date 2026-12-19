import { execFileSync } from 'node:child_process';
import { readFileSync, existsSync, lstatSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { isIP } from 'node:net';
import { join } from 'node:path';

const [action, first, second] = process.argv.slice(2);
const quiet = action === 'ci' || action === 'output';
const git = (...args) => execFileSync('git', args, {
  maxBuffer: 64 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe']
});
const gitText = (...args) => git(...args).toString('utf8').trim();
const nul = value => value.toString('utf8').split('\0').filter(Boolean);
const zero = /^0+$/;
const allowedMail = /^(?:franklin@cyber-consolidated\.com|[^@]+@(?:users\.noreply\.github\.com|example\.(?:com|org|net)))$/i;
const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
const pngChunks = new Set(['IHDR', 'PLTE', 'IDAT', 'IEND', 'sRGB', 'gAMA', 'cHRM', 'pHYs', 'iCCP', 'tRNS', 'sBIT', 'bKGD']);
const findings = new Set();
const inspected = new Map();

function allowedIp(address) {
  const [a, b, c] = address.split('.').map(Number);
  return a === 0 || a === 10 || a === 127 ||
    (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && b === 168) ||
    (a === 192 && b === 0 && c === 2) || (a === 198 && b === 51 && c === 100) ||
    (a === 203 && b === 0 && c === 113) || address === '255.255.255.255';
}

function inspectPng(bytes, issues) {
  let offset = signature.length;
  while (offset + 12 <= bytes.length) {
    const size = bytes.readUInt32BE(offset);
    const type = bytes.toString('ascii', offset + 4, offset + 8);
    if (offset + 12 + size > bytes.length) break;
    if (!pngChunks.has(type)) issues.add('PNG contains an unreviewed chunk');
    offset += 12 + size;
    if (type === 'IEND' && size === 0 && offset === bytes.length) return;
  }
  issues.add('PNG has malformed chunks or trailing data');
}

function inspect(bytes) {
  const issues = new Set();
  if (bytes.subarray(0, signature.length).equals(signature)) {
    inspectPng(bytes, issues);
    return issues;
  }
  const littleEndian = bytes[0] === 255 && bytes[1] === 254;
  const bigEndian = bytes[0] === 254 && bytes[1] === 255;
  if (!littleEndian && !bigEndian && bytes.includes(0)) return issues;

  const source = bigEndian
    ? Buffer.from(bytes.subarray(2)).swap16().toString('utf16le')
    : bytes.toString(littleEndian ? 'utf16le' : 'utf8');
  if (/-----BEGIN (?:[A-Z]+ )*PRIVATE KEY-----|\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,}|xox[baprs]-[A-Za-z0-9-]{15,}|(?:AKIA|ASIA)[A-Z0-9]{16})\b/.test(source)) {
    issues.add('possible credential or private key');
  }
  if (/\b(?:api[_-]?key|client[_-]?secret|access[_-]?token|password)\s*[:=]\s*["'][^\s"'<>{}\[\]]{12,}["']/i.test(source)) {
    issues.add('possible literal secret assignment');
  }
  if (/\b(?:[a-z0-9-]+\.onmicrosoft\.com|(?:ad|corp|internal|vpn|dc)\.cyber-consolidated\.com)\b/i.test(source)) {
    issues.add('internal or tenant namespace');
  }
  if (/\b(?:S-1-\d+(?:-\d+){2,}|[a-z]{2}-EMP-\d+|[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12})\b/i.test(source)) {
    issues.add('possible account or infrastructure identifier');
  }
  if (/[A-Z]:[\\/]+Users[\\/]+[^\\/]+[\\/]|\/(?:home|Users)\/[^/\s]+\/|\b(?:https?|sftp):\/\/[^/\s@]+:[^/\s@]+@/i.test(source)) {
    issues.add('user-specific path or credentials in URL');
  }
  const mail = source.match(/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi) ?? [];
  if (mail.some(address => !allowedMail.test(address))) issues.add('email address requiring review');
  const addresses = source.match(/(?<![\d.])(?:\d{1,3}\.){3}\d{1,3}(?![\d.])/g) ?? [];
  if (addresses.some(address => address.split('.').every(part => Number(part) <= 255) && !allowedIp(address))) {
    issues.add('public IPv4-like value requiring review');
  }
  const ipv6 = source.match(/(?<![:\w])(?:[a-f0-9]*:){2,}[a-f0-9:]+(?![:\w])/gi) ?? [];
  if (ipv6.some(address => isIP(address) === 6 && !/^(?:::1$|:::$|::$|f[cd]|fe[89ab]|2001:db8(?::|$))/i.test(address))) {
    issues.add('public IPv6-like value requiring review');
  }
  return issues;
}

function report(bytes, file, location) {
  if (/(?:^|\/)(?:\.env(?:$|[._-])|id_(?:rsa|dsa|ecdsa|ed25519)$)|\.(?:pfx|p12|key)$/i.test(file)) {
    findings.add(location + ' · ' + file + ' · sensitive file type');
  }
  const digest = createHash('sha256').update(bytes).digest('hex');
  if (!inspected.has(digest)) inspected.set(digest, inspect(bytes));
  for (const issue of inspected.get(digest)) findings.add(location + ' · ' + file + ' · ' + issue);
}

function reviewCommit(commit) {
  const short = commit.slice(0, 12);
  report(git('show', '-s', '--format=%ae%n%ce%n%B', commit), 'commit metadata', short);
  for (const entry of nul(git('ls-tree', '-r', '-z', commit))) {
    const tab = entry.indexOf('\t');
    const [mode, type, object] = entry.slice(0, tab).split(' ');
    const file = entry.slice(tab + 1);
    if (mode === '120000' || type === 'commit') {
      findings.add(short + ' · ' + file + ' · symbolic link or submodule requires review');
    } else if (!inspected.has(object + file)) {
      const bytes = git('cat-file', 'blob', object);
      report(bytes, file, short);
      inspected.set(object + file, []);
    }
  }
}

function reviewRange(tip, base, includeTip = true) {
  const commits = gitText('rev-list', tip, ...(base ? ['^' + base] : [])).split('\n').filter(Boolean);
  if (includeTip && !commits.includes(tip)) commits.unshift(tip);
  for (const commit of commits) reviewCommit(commit);
}

function reviewWorkingTree() {
  for (const file of new Set(nul(git('ls-files', '--cached', '--others', '--exclude-standard', '-z')))) {
    const stat = lstatSync(file, { throwIfNoEntry: false });
    if (!stat) continue;
    if (!stat.isFile()) {
      findings.add('working tree · ' + file + ' · symbolic link or non-file requires review');
      continue;
    }
    report(readFileSync(file), file, 'working tree');
  }
}

function reviewSite(directory) {
  if (!directory || !lstatSync(directory).isDirectory()) throw new Error('A built site directory is required.');
  const entries = readdirSync(directory, { recursive: true });
  if (!existsSync(join(directory, 'index.html'))) throw new Error('The site build is missing its index.');
  for (const file of entries) {
    const path = join(directory, file);
    const stat = lstatSync(path);
    if (stat.isDirectory()) continue;
    if (!stat.isFile()) {
      findings.add('site output · ' + file + ' · symbolic link or non-file requires review');
      continue;
    }
    report(readFileSync(path), file.replaceAll('\\', '/'), 'site output');
  }
}

function enforcePush(remote, url) {
  const targets = readFileSync(0, 'utf8').split(/\r?\n/).filter(Boolean)
    .map(line => line.trim().split(/\s+/))
    .filter(parts => !zero.test(parts[1]));
  if (!targets.length) return;
  const path = gitText('rev-parse', '--git-path', 'publication-review.json');
  if (!existsSync(path)) throw new Error('No approved publication review is recorded. See SECURITY-REVIEW.md.');
  let approvals;
  try {
    approvals = JSON.parse(readFileSync(path, 'utf8'));
  } catch {
    throw new Error('The publication approval record cannot be read as JSON.');
  }
  if (!Array.isArray(approvals)) throw new Error('The publication review record must be an array.');
  for (const [, object, ref, old] of targets) {
    const record = approvals.find(item => item?.url === url && item.ref === ref && item.commit === object &&
      item.previous === old && item.securityReview === 'passed' && item.publicationApproved === true &&
      typeof item.reviewer === 'string' && item.reviewer.trim() && typeof item.approvalReference === 'string' && item.approvalReference.trim());
    if (!record) throw new Error('No approved security and privacy review matches this destination and revision.');
    const tip = gitText('rev-parse', '--verify', object + '^{commit}');
    const base = zero.test(old)
      ? (remote === 'origin' && /^https:\/\/github\.com\/Kaeturah\/cyber-consolidated(?:\.git)?$/i.test(url)
        ? gitText('rev-parse', '--verify', 'refs/remotes/origin/master^{commit}') : null)
      : gitText('merge-base', old, tip);
    if (object !== tip) report(git('cat-file', 'tag', object), 'tag metadata', object.slice(0, 12));
    reviewRange(tip, base);
  }
}

try {
  if (action === 'push') {
    enforcePush(first, second);
  } else if (action === 'check') {
    reviewWorkingTree();
    const base = gitText('rev-parse', '--verify', (first ?? 'origin/master') + '^{commit}');
    reviewRange(gitText('rev-parse', 'HEAD'), base, false);
  } else if (action === 'ci') {
    if (![first, second].every(ref => /^[a-f0-9]{40}$/.test(ref ?? ''))) throw new Error('A pull request base and head are required.');
    reviewWorkingTree();
    const base = gitText('rev-parse', '--verify', first + '^{commit}');
    const head = gitText('rev-parse', '--verify', second + '^{commit}');
    reviewRange(head, base, false);
  } else if (action === 'output') {
    reviewSite(first);
  } else if (action === 'history') {
    const tip = gitText('rev-parse', '--verify', (first ?? 'origin/master') + '^{commit}');
    reviewRange(tip);
  } else {
    throw new Error('Use check [base] for the working tree and outgoing history, or history [ref] for an existing ref.');
  }
  if (quiet && findings.size) {
    console.error('Publication scan found issues. Run the review locally for details.');
  } else {
    for (const finding of findings) console.error(finding);
  }
  if (findings.size) process.exitCode = 1;
  else console.log('Automated publication checks passed. Manual evidence and privacy review is required.');
} catch (error) {
  if (quiet) {
    console.error('Publication scan could not complete. Run the review locally for details.');
  } else {
    console.error('Publication review blocked. ' + (error.status ? 'Git could not read the review range.' : error.message));
  }
  process.exitCode = 1;
}
