---
title: Creating a user in Entra ID
headline: Creating Sarah’s Via Wash account
kind: page
topic: building-identity-in-entra-id
order: 51
status: Needs validation
summary: Sarah is joining Operations as a Store Assistant at Stratford. I used that scenario to create her Entra account and check the resulting directory record.
updated: 2026-11-04
permalink: /identity-before-detection/building-identity-in-entra-id/creating-a-user/
next_action: "Groups and access continue this story. The next practical task is to inspect the existing groups and define what Sarah should receive. An Operations membership test has not been recorded yet."
next_action_url: /identity-before-detection/learning-and-build-record/
---
## Sarah joins the Stratford branch

When a new Store Assistant joins Via Wash, IT needs more than a name. The account has to identify the person and record the job and location that will shape their access.

I used **Sarah Eze** as a lab identity for this scenario: a Store Assistant working at **London - Stratford Branch** in **Operations**. This walkthrough covers the account itself. Access, authentication and device preparation follow as separate parts of her onboarding.

## Choosing the sign-in and display names

In Entra’s **Create new user** flow, I entered `sarah.eze` as the user principal name, or UPN, and **Sarah Eze** as the display name. The UPN is the sign-in identifier; the display name is what colleagues see.

I kept the mail nickname derived from the UPN, left the account enabled and used the auto-generated password option. The tenant part of the name is redacted and the password remains masked. Creating an email-shaped sign-in name does not create or verify a mailbox.

{% include evidence.html image="/assets/evidence/vw-entra-001-create-user-basics-2026-10-29.png" title="Sarah’s sign-in name, display name and initial account settings." alt="Create new user Basics tab for Sarah Eze. The UPN begins sarah.eze, its tenant domain is redacted, the password is masked and auto-generated, and the account is enabled." %}

## Recording her place in Via Wash

On **Properties**, I selected **Member** because Sarah represents an employee within the organisation. I entered **Store Assistant** as the job title, **Via Wash** as the company, **Employee** as the employee type and `VW-EMP-001` as the test employee ID.

I put **London - Stratford Branch** in **Office location**. Sarah belongs to Operations wherever she works; the branch describes her location. I left the manager and hire date blank because those details had not been established.

The capture also records a mistake: I entered **Store Operations** in the Department field. The department name in the business model is **Operations**. That value still needs a documented correction before it is used in a department-based membership rule.

{% include evidence.html image="/assets/evidence/vw-entra-002-create-user-properties-2026-10-29.png" title="The employee profile, including the Department value that needs correcting to Operations." alt="Sarah Eze’s Properties: Member, Store Assistant, Via Wash, Department Store Operations, employee ID VW-EMP-001, Employee, and office location London - Stratford Branch. Hire date and manager are blank." %}

## Keeping access as a separate decision

The **Assignments** tab offered group, directory-role and administrative-unit assignments. I left them empty for this account creation.

A Store Assistant should receive access appropriate to that job, so there needs to be a decision about the required resources before an access group is assigned. Department and job title can inform a membership rule later, but entering those values alone does not grant access.

{% include evidence.html image="/assets/evidence/vw-entra-003-create-user-assignments-2026-10-29.png" title="No groups or directory roles were selected during account creation." alt="The Assignments tab displays No assignments to display, with options to add a group, role or administrative unit." %}

## Checking that Entra created the account

I reviewed the details, selected **Create** and received Entra’s success notification. I then checked **All users**, where Sarah appeared as a **Member**.

{% include evidence.html image="/assets/evidence/vw-entra-006-user-list-2026-10-29.png" title="Sarah Eze appears in All users as a Member after creation." alt="Entra All users list showing Sarah Eze as a Member. The tenant portion of her UPN and the unrelated account are redacted." %}

<details class="supporting-evidence" markdown="1">
<summary>View the review screen and creation confirmation</summary>

{% include evidence.html image="/assets/evidence/vw-entra-004-create-user-review-2026-10-29.png" title="The final review before submitting Sarah’s account." alt="Review and create shows Sarah’s account and employee details, including Department Store Operations and no selected assignments. Tenant information and password are masked." %}

{% include evidence.html image="/assets/evidence/vw-entra-005-create-user-success-2026-10-29.png" title="Entra confirms that Sarah Eze was successfully created." alt="Microsoft Entra notification stating Successfully created user Sarah Eze." %}

</details>

The result is an account in the directory. These captures do not establish a successful sign-in, application access, device enrolment or app installation; those checks belong to the next parts of the build.

## What I’m carrying into the group work

The Department correction is one immediate action. Alongside it, I need to inspect the existing groups and decide what a Store Assistant should receive. An assigned membership test can be performed independently of a department rule; automatic membership will require consistent attributes and its own validation.

The next write-up will follow those decisions into configuration and testing when the work is recorded. The [learning and build record]({{ '/identity-before-detection/learning-and-build-record/' | relative_url }}) keeps the learning progress and practical results together.

<details class="reference-note" markdown="1">
<summary>Learning references</summary>

The related Microsoft Learn units are [Create a new user in Microsoft Entra ID](https://learn.microsoft.com/en-us/training/modules/manage-security-controls-identity-access/5-create-new-user) and [Secure Microsoft Entra groups](https://learn.microsoft.com/en-us/training/modules/manage-security-controls-identity-access/6-secure-microsoft-entra-groups). The user concepts have been discussed; a knowledge-check result has not been recorded.

</details>
