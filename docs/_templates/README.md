# Updating Cyber Consolidated

The site builds from /docs on master with GitHub Pages and Jekyll. This folder and _legacy are excluded from the website, but their contents remain visible in the public GitHub repository. They must contain no private notes or secrets.

## Keep the story and progress consistent

- Edit the article in _iam or _domain_email. Preserve its permalink.
- Update _data/project-progress.yml when a new practical result is established. Project cards, overviews and About reuse it.
- Update _data/journey.yml when the technical scope or next action changes. It defines the six stages, including hybrid identity and on-premises infrastructure.
- Keep the learning-and-build-record page aligned with the implementation. Record a Learn unit as complete only when its completion is established.
- Add a dated journal entry for meaningful work. Do not backdate an unverified implementation.

## Topics and stages

A topic groups related articles. The six technical stages describe the architecture; topic positions are not stage numbers.

Each topic has kind: topic. Its articles use kind: page and the same topic slug. The order field sorts them. Previous and next links stay within that topic, so an unfinished identity sequence cannot silently send readers into application security.

Design notes use status: Planned. The other authoring values remain Documented, In progress and Needs validation. They are working metadata, not a count of completed technical controls. Use next_action and an optional next_action_url on the last available article to explain where work continues.

## Evidence

Follow the repository-wide [security and privacy review](../../SECURITY-REVIEW.md) before sharing any candidate.

Publish only approved screenshots, preserving the original pixels and redactions. Store them in assets/evidence with a clear descriptive name. Include capture dates only when the release review approves them. Add their actual width and height to _data/evidence.json to reserve layout space.

Use evidence.html with image, title and alt. Write one useful caption. Explain test outcomes and limitations in the article; avoid repeating an assessment form below every image. Without an approved image, the include displays a compact placeholder.

The image viewer supports fit, actual size, keyboard close and return to the original reading position. The image link remains usable without JavaScript.

## Content checks

Keep the six departments consistent: Management, Finance, HR, Operations, Delivery Team and IT. Security and cloud functions belong within IT.

Use Microsoft lab for the environment and Via Wash for the business scenario. The records call the setup tenant Cyber Consolidated; a separate Via Wash tenant has not been verified. Confirm the directory in the portal before adding a definitive tenant inventory.

A document's updated date records an editorial update. It does not establish a fresh tenant test. Keep actual configuration and capture dates in the private evidence record. Include dates in public prose when they support the case and the release review approves them.

Before publishing, check front matter and Liquid syntax, duplicate output paths, internal links and anchors, image paths, keyboard navigation, narrow layouts and the GitHub Pages build.
