---
title: Start here
headline: "Start here: the business, the lab and the journey"
short: Start here
kind: topic
topic: start-here
order: 10
status: Documented
summary: Meet Via Wash, understand the scope of the lab, and choose where to begin reading.
updated: 2026-11-04
permalink: /identity-before-detection/start-here/
---
## What I’m building

Via Wash is a laundry pickup and delivery business in development. Its customer application was already being built when I started looking at the IT behind it: employee accounts, access, devices, support and security.

I’m using that business context to build and test an environment in a Microsoft lab. Sarah Eze is a test identity representing an Operations Store Assistant. The work is practical, but it is not a production customer deployment.

## How to find your way around

The [project overview]({{ '/identity-before-detection/' | relative_url }}) brings the articles together. Start with the company and the environment, then follow the identity decisions into the practical build.

- **Start here:** meet the business, read the overall plan and understand its six departments.
- **Preparing the Microsoft environment:** the tenant, E5 trial and Intune groundwork.
- **Designing identity and access:** naming, groups, access baselines and administrative access.
- **Identity lifecycle:** how the business handles people joining, changing jobs and leaving.
- **Building identity in Entra ID:** the actual accounts and, as the work progresses, groups and authentication.
- **Application security:** the existing logging and detection work in the customer application.

These are reading topics. The [six technical stages]({{ '/identity-before-detection/' | relative_url }}#roadmap) describe the wider engineering journey, including devices, protection, hybrid infrastructure, monitoring and response. IT Support & Operations runs through that journey within the IT department.

## Where the work has reached

{{ site.data.project-progress.iam.summary }}

{{ site.data.project-progress.iam.next }} The [learning and build record]({{ '/identity-before-detection/learning-and-build-record/' | relative_url }}) connects the Learn topics, implementation, checks and next actions.

## Reading the results

Design notes explain decisions that still need implementation. Practical walkthroughs record what was configured, what I checked and the result. A successful account creation establishes a directory account; sign-in and application access need their own tests.

The setup records call the tenant Cyber Consolidated. These pages use **Microsoft lab** for that environment and **Via Wash** for the business scenario; a separate Microsoft lab has not been verified in the current record.
