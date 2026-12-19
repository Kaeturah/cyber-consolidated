---
title: Virtual Infrastructure Foundation
eyebrow: Milestone 01 · Virtual infrastructure
kind: topic
topic: virtual-infrastructure-foundation
order: 10
status: Documented
summary: A Windows server and a staff workstation are the starting point for the Via Wash support lab. This milestone covers the host capacity assessment and the configuration of its first server VM, VW-DC01.
permalink: /via-wash-it-support/virtual-infrastructure-foundation/
---

## What the support team needs to test

When a Via Wash employee cannot sign in to a workstation, the fault could lie with the workstation, its ability to find the domain, or the employee’s account. To investigate that kind of incident for the simulated laundry business, the lab design calls for a Windows server to provide directory and DNS services and a Windows client from which to test the employee experience.

A dedicated virtual network is part of that design so changes to addressing and name resolution can be tested independently of the home network. This milestone covers the server VM preparation. The next milestone records the server and directory deployment.

## Sizing the lab against the host

The Windows Home laptop also serves as an everyday workstation. A PowerShell assessment showed an AMD Ryzen 5 5600H with six cores and twelve logical processors, firmware virtualisation enabled, and 27.85 GiB of reported physical memory. The C: volume had 150.61 GiB free out of 475.69 GiB at assessment.

I chose two vCPUs and 4096 MB of memory as a starting allocation for the server, leaving capacity for the host and the planned client. Reserving the server’s entire 60 GB disk up front would immediately consume space also needed for the workstation. A dynamically allocated disk lets the host file grow as the guest writes data. That growth still counts against the same free space.

## Preparing the server VM

VirtualBox 7.2.22 was installed on the host. Opening VirtualBox Manager confirmed that the management application launched successfully. In the creation wizard for `VW-DC01`, the virtual hardware selections were two vCPUs and 4096 MB of RAM, with EFI disabled.

{% include evidence.html image="/assets/evidence/via-wash-it-support/04-vm-hardware.png" title="Server VM hardware selections" alt="VirtualBox hardware panel showing 4096 MB of base memory, two CPUs and an unchecked Use EFI box." caption="Processor, memory and firmware settings selected for the server before creation." %}

For storage, the wizard shows a new 60 GB VirtualBox Disk Image (VDI) with full pre-allocation disabled.

{% include evidence.html image="/assets/evidence/via-wash-it-support/05-vm-dynamic-disk.png" title="Virtual disk configuration" alt="VirtualBox disk panel showing a new 60.00 GB VDI with Pre-allocate Full Size unchecked." caption="The 60 GB value is the virtual disk’s capacity. The unchecked pre-allocation option allows the host file to grow on demand. An unrelated disk filename is masked." %}

The installation media came from the Microsoft Evaluation Center. VirtualBox recognised the Windows Server 2025 Standard Evaluation ISO as build `26100.32230`. The wizard used the Windows Server 2022 (64-bit) guest profile with unattended installation disabled. The profile is a VM setting. The installed edition is recorded in the directory deployment milestone.

## Implementation status and handoff

The build record confirms creation of `VW-DC01`. The screenshots document the hardware and storage selections made during preparation. The [directory deployment milestone]({{ '/via-wash-it-support/centralised-identity-infrastructure/' | relative_url }}) records the subsequent Windows Server installation, addressing and promotion. Client sign-in remains part of the [project roadmap]({{ '/via-wash-it-support/' | relative_url }}#planned-work).
