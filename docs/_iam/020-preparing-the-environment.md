---
title: Preparing the Microsoft environment
headline: Preparing the Microsoft environment
kind: topic
topic: preparing-the-environment
order: 20
status: In progress
summary: Establishing the tenant and licence, then checking what each service needs before it becomes part of the Via Wash build.
updated: 2026-11-04
permalink: /identity-before-detection/preparing-the-environment/
short: Environment
---
## Somewhere to build

Via Wash’s staff identities and device controls need a Microsoft tenant: a directory and administrative space for users, settings and services. I use a Microsoft lab for this work. Its setup was recorded under Cyber Consolidated; Via Wash supplies the business scenario.

The tenant is the starting point. The next question is which services are available, what state they are in and what needs configuring before an employee can use them.

## What the E5 trial established

I added Microsoft 365 E5 through the admin centre and assigned the first licence. The [tenant and E5 page]({{ '/identity-before-detection/preparing-the-environment/tenant-and-e5-licence/' | relative_url }}) records that setup and the trial’s recorded end date of **16 November 2026**.

Each service still needs its own prerequisites, settings and practical checks. Current subscription and billing state must be checked in the admin centre; the setup captures are historical records.

## The checks already recorded

The [Intune walkthrough]({{ '/identity-before-detection/preparing-the-environment/intune-readiness/' | relative_url }}) records the starting dashboard, a dedicated test group and a saved MDM user scope limited to that group. Enrolment and policy tests are the next device-management steps.

The identity build has also started: [Sarah’s account]({{ '/identity-before-detection/building-identity-in-entra-id/creating-a-user/' | relative_url }}) was created in Entra. Group access, first sign-in and authentication controls still need to be checked.

## What needs checking next

For identity, I need to inspect the existing groups and establish the access Sarah’s role requires. For devices, I need a suitable Windows test machine and a successful enrolment before testing settings, compliance and applications.

Defender setup and central monitoring have not been recorded yet. Their availability and prerequisites will be checked before use. Microsoft Sentinel also needs a separate Azure subscription and cost assessment.

Each service’s work belongs in its own walkthrough. The [six-stage roadmap]({{ '/identity-before-detection/' | relative_url }}#roadmap) shows how they connect.
