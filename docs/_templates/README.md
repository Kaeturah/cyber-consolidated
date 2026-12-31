# Updating Cyber Consolidated

The site builds from /docs on master with GitHub Pages and Jekyll. This folder and _legacy are excluded from the website, but their contents remain visible in the public GitHub repository. They must contain no private notes or secrets.

## Keep the story and progress consistent

- Edit the article in _iam or _via_wash_it. Preserve its permalink.
- Update _data/project-progress.yml when a new practical result is established. Project cards, overviews and About reuse it.
- Update _data/journey.yml when the technical scope or next action changes. It defines the six stages, including hybrid identity and on-premises infrastructure.
- Keep the learning-and-build-record page aligned with the implementation. Record a Learn unit as complete only when its completion is established.
- Update the relevant case study after completing a verified practical milestone. Keep progress notes and dates privately.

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

## Via Wash case-study reading experience

Use `via-wash-chapter` for each completed or planned Via Wash infrastructure chapter. Preserve the chapter permalink, title, order, and evidence boundary. Supply a scenario-led `headline` and `lead`, a short `facts` list (use `state: open` for unresolved outcomes), and `section_nav` with real section IDs. Put business context, plain-English technical choices and observed outcomes in the main reading path. Keep exact configuration, commands, output excerpts and detailed evidence in native `details.tech` disclosures. Use `case-evidence.html` with approved assets and meaningful captions; do not reproduce screenshots in multiple sections. Use mobile-stacking diagrams for processes and a short revision recap with limitations. Do not claim user-confirmed results as screenshot-proven, or planned tasks as implemented. Keep IAM articles separate.
