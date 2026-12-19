# Security and privacy review before publication

Every Cyber Consolidated release requires a security and privacy review before any candidate commit or artifact leaves the private workspace. This applies to every project, journal entry, site change, downloadable file and Git ref, including public feature branches and pull requests. Review the existing public content on the first release under this policy and whenever a concern is found.

## Prepare evidence

- Keep originals, diagnostic logs, review records and unredacted exports in access-controlled storage outside the repository and Jekyll output. Keep the minimum copies needed for verification.
- Retain verified details that explain the work, including safe isolated lab hostnames, private addresses, subnets, topology, role choices and test outcomes. Identify Via Wash as a simulated enterprise lab in its project context and case studies.
- Keep intentionally public website and business-contact details where the documentation needs them. Review registered domains, tenant domains and environment-specific subdomains in context. Use labelled placeholders such as `[lab-domain]` wherever an actual internal namespace is omitted. Label illustrative values and preserve the distinction between implementation and design.
- Remove credentials, tokens, recovery material, personal information, public IP addresses, account identifiers, tenant and subscription IDs, SIDs, GUIDs, serials, MAC addresses, local identities and unrelated infrastructure details from public evidence. Use permanent opaque masks or crops. Export a flattened copy without identifying metadata, inspect it at full size and verify it independently of the browser. Keep the underlying infrastructure and original evidence intact.

## Review the exact release

1. Inventory every file, rendered page and asset in the release. Read each screenshot, diagram, command and result, code snippet, downloadable file and changed repository file. Expand archives and inspect their contents, embedded assets, layers, comments, revisions, filenames, alternate text and metadata as applicable. Review repository-only files and ignore rules as well as site output.
2. Review the Git commits that will become public, including intermediate or deleted content, messages, annotated tags and author and committer details. Build the site locally and inspect its output and direct asset URLs for raw evidence or accidental copies. From the checkout root, run `node scripts/publication-review.mjs check origin/master`. Use `node scripts/publication-review.mjs history origin/master` to audit the existing public history. These checks flag common markers and PNG metadata. The manual review covers image pixels, other file metadata, archives, actual account context and identifiers outside those rules.
3. Report findings to the owner privately before requesting publication approval. Record which files were reviewed, what was masked or retained, and the scope of any historical exposure. Keep unresolved release findings open. If a suspected credential has been published, notify the owner privately and handle revocation or rotation before repository cleanup. Coordinate any history rewrite separately. [GitHub guidance on removing sensitive data](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository)
4. Obtain explicit owner approval for the exact reviewed commit, destination and publication route. Changes to the candidate or destination require a new review. Keep the approval reference in the private release record.

## Local Git gate

Install the repository hook with `git config --local core.hooksPath .githooks` after checking for existing local hooks. The hook runs the publication checks before a push and requires an approval record matching each destination ref and object ID. Keep the record at the path returned by `git rev-parse --git-path publication-review.json`. Use the full Git object IDs and exact push URL. For a new destination ref, use an all-zero `previous` of the same length as the object ID. Complete the record only after the manual review and explicit publication approval.

```json
[
  {
    "url": "https://github.com/Kaeturah/cyber-consolidated.git",
    "ref": "refs/heads/master",
    "previous": "<current remote object ID>",
    "commit": "<reviewed outgoing object ID>",
    "securityReview": "passed",
    "reviewer": "<reviewer>",
    "publicationApproved": true,
    "approvalReference": "<private approval reference>"
  }
]
```

GitHub Pages currently publishes automatically from `master:/docs`. Apply this review before pushing to any public ref, merging, web editing, uploading a release, or publishing a preview. Server-side enforcement for web edits and other checkouts requires separately configured GitHub rules or deployment protection. [GitHub Pages publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Pull request checks

The Publication checks workflow reviews the proposed merge tree and commits between the pull request base and head, builds the Jekyll site with the GitHub Pages dependencies, and checks the generated files. Logs report only pass or fail. For details, reproduce the checks in a private checkout with `node scripts/publication-review.mjs check origin/master` and a local Jekyll build. Keep the manual review and exact-revision approval for every public push, including a branch opened to run CI.
