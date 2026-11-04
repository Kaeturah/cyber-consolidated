---
layout: page
title: Learning and build record
eyebrow: Via Wash · Learning and build record
summary: The topics I have worked through, how they connect to the lab and the checks still to do.
description: Microsoft Learn progress, Via Wash implementation, testing and evidence recorded separately.
nav: projects
---
[Back to Identity Before Detection]({{ '/identity-before-detection/' | relative_url }})

## How learning becomes part of the environment

My learning plan covers 51 Microsoft Learn units. I work through a concept, explain how it matters to Via Wash, apply it where the lab is ready, test the result and capture useful evidence. Related units belong in one connected write-up when they continue the same subject.

Learning a concept and implementing it are recorded separately. This page contains the progress that can be established so far; it is not a claim that all 51 units have been completed or reconciled.

## Environment setup

The E5 setup record covers the trial and first licence assignment. The Intune record covers the starting dashboard, assigned test group and saved MDM user scope.

The [Intune walkthrough]({{ '/identity-before-detection/preparing-the-environment/intune-readiness/' | relative_url }}) includes the relevant images. Device enrolment, configuration-policy deployment and compliance testing remain outstanding. The setup record gives **16 November 2026** as the E5 trial end date; current licensing and billing state need checking in the admin centre.

## Creating the first user

I discussed the difference between a sign-in name and display name, employee properties, Member and Guest identities, and the assignments available during user creation.

I then [created Sarah Eze’s account]({{ '/identity-before-detection/building-identity-in-entra-id/creating-a-user/' | relative_url }}) for the Operations Store Assistant scenario. The captures dated **29 October 2026** show the values entered, creation confirmation and Sarah in the directory. They also record the Department discrepancy: **Store Operations** needs to be corrected to **Operations**.

The creation is demonstrated. First sign-in and resource access have not been tested in that record. A completed knowledge check or quiz score has not been recorded.

## Groups and access: the next practical topic

The discussion has moved to security and Microsoft 365 groups, assigned membership and dynamic membership. The existing group inventory includes the previously documented Intune test group, so its purpose and membership need checking before using or creating groups for a different purpose.

The proposed Operations group and its membership test are still pending. A resource such as an Operations procedures site is a possible scenario resource, not an existing configured site.

The next practical sequence is to inspect existing groups, define Sarah’s access, configure the appropriate membership, and verify the result. If automatic membership is tested, the rule and the source attributes both need checking.

## The evidence to capture next

For the Department correction, one image after saving should show **Operations**. For the group work, record the selected group type and membership method, then the resulting membership. A later resource-access test must establish whether Sarah can reach the intended resource and is denied anything outside the design.

I don’t need an image of every click. I need the configuration that explains the decision and the result that demonstrates whether it worked. Screenshots are reviewed and redacted before publication.

## Keeping the record current

For each unit or connected topic I will record the source, key concepts, application to Via Wash, configuration, test outcome, evidence and knowledge review. Unknown progress stays unconfirmed.

The next technical work remains groups and access. The [six-stage roadmap]({{ '/identity-before-detection/' | relative_url }}#roadmap) connects that identity work to devices, protection, hybrid infrastructure, monitoring and incident response.
