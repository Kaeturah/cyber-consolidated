---
title: Building identity in Entra ID
headline: From an HR request to a working account
kind: topic
topic: building-identity-in-entra-id
order: 50
status: In progress
summary: Sarah joins Operations at Stratford. Follow the account creation, then the access and authentication work that will make the account useful.
updated: 2026-11-04
permalink: /identity-before-detection/building-identity-in-entra-id/
short: Entra ID
---
## Sarah is joining Operations

Sarah Eze represents a new Store Assistant at Via Wash’s London - Stratford Branch. In this scenario, HR provides the employee details and IT turns them into an account, suitable access and a prepared device.

I started with the account. Entra confirmed its creation, and Sarah appeared in the directory. The [walkthrough]({{ '/identity-before-detection/building-identity-in-entra-id/creating-a-user/' | relative_url }}) follows the details entered and the result.

## Why the profile matters

The sign-in name identifies the account. The display name identifies Sarah to colleagues. Department, job title and location describe where she fits in the business, and may later help decide group membership.

There is an attribute correction to make: the creation capture shows **Store Operations**, while Via Wash’s department is **Operations**. That needs attention before a rule matches on department. It does not prevent an assigned group from being used to test manual membership.

## Groups connect people to access

The next task is to inspect the groups already in the tenant, decide which resources an Operations Store Assistant needs and choose how membership should be managed. A group needs a purpose, an owner and a defined assignment before it can provide useful access.

The existing Intune test group has a separate purpose: limiting the users in the MDM enrolment scope. The proposed Operations group has not yet been recorded as created or tested.

## What follows the account

Group membership, authentication and an actual sign-in each need their own checks. Device enrolment and application deployment then build on the identity work through Intune.

The [learning and build record]({{ '/identity-before-detection/learning-and-build-record/' | relative_url }}) records where the related Learn topics and practical work have reached. Related units will be written up together when they continue one subject.
