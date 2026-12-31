---
title: Building a Centralised Identity Infrastructure
eyebrow: Centralised identity infrastructure
kind: topic
topic: centralised-identity-infrastructure
order: 20
status: Implemented
summary: A Windows Server domain controller provides central identity and DNS. Server-side validation succeeded in key areas, with unresolved DCDiag findings retained.
permalink: /via-wash-it-support/centralised-identity-infrastructure/
headline: Build the identity services employees depend on
lead: Imagine a business expanding across locations. IT needs one place to manage employees, their computers and their access — and a reliable way for workstations to find and authenticate against it.
section_nav:
- id: identity
  label: Central identity
- id: architecture
  label: Server architecture
- id: promotion
  label: Domain promotion
- id: validation
  label: Health checks
- id: sign-in
  label: Sign-in flow
- id: recap
  label: Quick revision
facts:
- title: Domain controller deployed
  note: Active Directory and DNS installed
- title: Directory, DNS and time checks observed
  note: Server-side results recorded
- title: Health checks had failures
  note: DFS recovery observed; clean retest open
  state: open
layout: via-wash-chapter
---

<section class="chapter-section" id="identity" aria-labelledby="identity-title">
  <span class="legacy-anchor" id="one-place-to-manage-employee-identities" aria-hidden="true"></span>
  <h2 id="identity-title">One place to manage employee identities</h2>
<p class="section-intro">Imagine opening a new Via Wash office. Every employee needs their own account, but their access should follow their role. Managing a separate identity on every PC would be difficult to support.</p>
<p class="section-text">Active Directory Domain Services (AD DS) provides a central directory for accounts, computers and groups. IT can use it to manage sign-in and group-based access. Group Policy provides the foundation for managing consistent settings; its application to clients is a separate test.</p>
</section>

<section class="chapter-section" id="architecture" aria-labelledby="architecture-title">
  <span class="legacy-anchor" id="the-deployed-architecture" aria-hidden="true"></span>
  <h2 id="architecture-title">Give clients a server they can find</h2>
<p class="section-intro">The server created in the previous milestone became the first writable domain controller. It runs three related services: directory services for identity, DNS to help clients locate the domain, and time synchronisation for time-sensitive authentication.</p>
<div class="architecture" aria-label="Active Directory lab architecture">
  <div class="architecture-root"><strong>VW-DC01</strong><span>Windows Server · domain controller</span></div>
  <div class="architecture-branches">
    <div class="layer"><p class="name">Active Directory</p><p>Stores accounts and authenticates domain identities.</p></div>
    <div class="layer"><p class="name">DNS</p><p>Resolves names and helps computers locate directory services.</p></div>
    <div class="layer"><p class="name">Windows Time</p><p>Keeps the server clock in sync for authentication.</p></div>
  </div>
</div>
<details class="tech" id="tech-architecture">
  <summary><span class="summary-title">View deployed server and network settings</span></summary>
  <div class="tech-content">
<dl class="field-list">
  <dt>Operating system</dt><dd>Windows Server 2025 Standard Evaluation</dd>
  <dt>Hostname</dt><dd>VW-DC01</dd>
  <dt>Static IPv4</dt><dd><code>192.168.50.10</code></dd>
  <dt>Lab subnet</dt><dd><code>192.168.50.0/24</code></dd>
  <dt>Forest / root domain</dt><dd><code>[lab-domain]</code> (internal namespace masked)</dd>
  <dt>NetBIOS name</dt><dd>VIAWASH</dd>
  <dt>Forest / domain functional levels</dt><dd>Windows Server 2025</dd>
  <dt>Controller</dt><dd>Writable; Global Catalog enabled</dd>
  <dt>DNS</dt><dd>Installed and validated</dd>
  <dt>External NTP</dt><dd><code>time.windows.com</code></dd></dl>
  </div>
</details>
</section>

<section class="chapter-section" id="promotion" aria-labelledby="promotion-title">
  <span class="legacy-anchor" id="promotion-and-server-roles" aria-hidden="true"></span>
  <h2 id="promotion-title">Promote the server into a domain controller</h2>
<p class="section-intro">Installing the server role is not enough on its own. The server must then be promoted so that it can provide domain authentication and host the Active Directory database.</p>
<p class="section-text">The AD DS wizard passed its prerequisite checks and promoted VW-DC01 into the first domain controller of the new forest. The DNS delegation warning remained visible; subsequent tests showed working local and external DNS resolution.</p>
{% include case-evidence.html image="/assets/evidence/via-wash-it-support/ad-server-manager-roles.png" title="AD DS and DNS in Server Manager" alt="Server Manager dashboard listing AD DS and DNS among the installed roles." caption="The installed roles are visible after promotion. Directory queries below establish that the controller works." %}<details class="tech" id="tech-promotion">
  <summary><span class="summary-title">View configuration and promotion evidence</span></summary>
  <div class="tech-content">
{% include case-evidence.html image="/assets/evidence/via-wash-it-support/ad-review-options.png" title="Active Directory configuration" alt="AD DS review showing the new forest, VIAWASH NetBIOS name, Windows Server 2025 functional levels, Global Catalog and DNS." caption="Review Options records the chosen configuration before promotion; the internal namespace is masked." single=true %}{% include case-evidence.html image="/assets/evidence/via-wash-it-support/ad-prerequisite-check.png" title="Promotion prerequisite checks" alt="Prerequisites Check reports all checks passed with a DNS delegation warning." caption="The prerequisite checks passed; the DNS delegation warning is preserved. Internal namespace masked." single=true %}{% include case-evidence.html image="/assets/evidence/via-wash-it-support/ad-promotion-in-progress.png" title="Domain controller promotion" alt="AD DS installation screen showing VW-DC01 waiting for DNS installation to finish." caption="The wizard was installing DNS; post-promotion queries establish the resulting configuration. Internal namespace masked." single=true %}
  </div>
</details>
</section>

<section class="chapter-section" id="validation" aria-labelledby="validation-title">
  <span class="legacy-anchor" id="server-side-validation" aria-hidden="true"></span>
  <h2 id="validation-title">Check that the infrastructure works</h2>
<p class="section-intro">Could a workstation locate the server and authenticate against it? Before testing the employee experience, the server itself was checked for directory, DNS and time-service health.</p>
<div class="test-cards">
  <div class="test"><div class="test-head"><h3>Directory and domain discovery</h3><span class="status">Returned expected records</span></div><p>The domain, forest and writable Global Catalog controller were returned. DNS located the server and its directory locator record; external resolution worked.</p></div>
  <div class="test"><div class="test-head"><h3>Time sync and essential shares</h3><span class="status">Observed</span></div><p>SYSVOL and NETLOGON were present. The clock source changed to time.windows.com and five measurements were close to 0.418 seconds.</p></div>
  <div class="test"><div class="test-head"><h3>Domain controller health</h3><span class="status status-open">Mixed result</span></div><p>Most DCDiag checks passed, but DFSREvent and SystemLog failed. DFS Replication recorded automatic recovery after an unexpected shutdown. A completely clean retest was not established.</p></div>
</div>
<details class="tech" id="tech-validation">
  <summary><span class="summary-title">View the actual validation commands and selected results</span></summary>
  <div class="tech-content">
<h3><code>Get-ADDomain, Get-ADForest, Get-ADDomainController</code></h3><p>Returned the new domain and forest, Windows Server 2025 functional levels and writable Global Catalog controller.</p>
<h3><code>Get-DnsClientServerAddress</code></h3><p>The Ethernet interface used its local DNS resolver for IPv4.</p>
<h3><code>nslookup VW-DC01.[lab-domain] 192.168.50.10</code></h3><p>Returned the controller’s static address.</p>
<h3><code>nslookup -type=SRV _ldap._tcp.dc._msdcs.[lab-domain] 192.168.50.10</code></h3><p>The locator record pointed to VW-DC01.[lab-domain] on LDAP port 389.</p>
<h3><code>nslookup microsoft.com</code></h3><p>Returned an external DNS answer through the local resolver.</p>
<h3><code>net share</code></h3><p>SYSVOL and NETLOGON were present.</p>
<h3><code>w32tm /query /status</code></h3><p>The source switched from the local clock to time.windows.com after a successful resync.</p>
<h3><code>w32tm /stripchart /computer:time.windows.com /dataonly /samples:5</code></h3><p>Returned five offsets close to 0.418 seconds.</p>
<h3><code>dcdiag</code></h3><p>Most checks passed; DFSREvent and SystemLog reported failures.</p>
<h3>Selected output from the queries and NTP capture</h3>
<pre><code>DomainMode: Windows2025Domain
ForestMode: Windows2025Forest
IsGlobalCatalog: True
IsReadOnly: False
Source: time.windows.com,0x8

Time offset (seconds)
+0.4186573
+0.4188114
+0.4180264
+0.4182339
+0.4176908</code></pre>
<p>DFS Replication events 2212, 2218 and 2214 recorded automatic recovery following an unexpected shutdown. No manual DFS repair was performed. The shutdown cause remains unconfirmed, and wider System log findings remain open.</p>
<p><a href="https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/dcdiag">Microsoft’s DCDiag reference</a></p>
  </div>
</details>
</section>

<section class="chapter-section" id="sign-in" aria-labelledby="sign-in-title">
  <span class="legacy-anchor" id="intended-workstation-sign-in" aria-hidden="true"></span>
  <h2 id="sign-in-title">How the employee will sign in</h2>
<p class="section-intro">This is the intended client authentication flow at this milestone. DNS is the bridge between the employee's workstation and the domain controller.</p>
<ol class="flow" aria-label="Intended domain sign-in flow">
  <li><span class="flow-title">Employee signs in</span><span class="flow-caption">Managed workstation</span></li>
  <li><span class="flow-title">DNS lookup</span><span class="flow-caption">Finds the controller</span></li>
  <li><span class="flow-title">Domain authentication</span><span class="flow-caption">Controller verifies identity</span></li>
  <li class="target"><span class="flow-title">Authorised resources</span><span class="flow-caption">Permissions decide access</span></li>
</ol>
<p class="boundary">The server-side checks came first. A later chapter records the actual Windows 11 domain sign-in and departmental access tests.</p>
<details class="tech" id="tech-discovery">
  <summary><span class="summary-title">View the domain discovery reference</span></summary>
  <div class="tech-content">
<p><a href="https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/dc-locator">Microsoft’s domain controller discovery reference</a></p>
  </div>
</details>
</section>

<section class="chapter-section" id="recap" aria-labelledby="recap-title">
  <span class="legacy-anchor" id="from-infrastructure-to-employee-administration" aria-hidden="true"></span>
  <h2 id="recap-title">What this demonstrates</h2>
<div class="recap"><h3>Quick revision</h3><ul>
<li><strong>Domain controller:</strong> centrally manages domain identities and authentication.</li>
<li><strong>DNS:</strong> helps a workstation discover the domain controller.</li>
<li><strong>Time synchronisation:</strong> matters for time-sensitive authentication.</li>
<li><strong>Validation:</strong> a successful role installation is not the same as a clean health check.</li></ul></div>
<p class="boundary"><strong>Evidence boundary:</strong> the directory, DNS and time-service results were observed on the server. Both DCDiag failures and the unknown shutdown cause remain recorded; client-side validation is addressed in the next chapter.</p>
</section>
