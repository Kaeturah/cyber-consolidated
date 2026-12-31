---
title: Virtual Infrastructure Foundation
eyebrow: Virtual infrastructure foundation
kind: topic
topic: virtual-infrastructure-foundation
order: 10
status: Documented
summary: A virtual Windows server prepared within the host’s available resources, laying the foundation for an isolated IT support lab.
permalink: /via-wash-it-support/virtual-infrastructure-foundation/
headline: Build a lab where IT can safely investigate problems
lead: Imagine an employee who cannot sign in. Before IT can reproduce the problem, it needs an isolated environment with a server, a workstation and enough resources to run them both.
section_nav:
- id: need
  label: Lab design
- id: sizing
  label: Host capacity
- id: vm
  label: Server VM
- id: recap
  label: Quick revision
facts:
- title: Host capacity assessed
  note: CPU, memory and storage recorded
- title: Server hardware selected
  note: Two CPUs and 4 GB memory shown
- title: Server VM created
  note: Confirmed in the lab record
layout: via-wash-chapter
---

<section class="chapter-section" id="need" aria-labelledby="need-title">
  <span class="legacy-anchor" id="what-the-support-team-needs-to-test" aria-hidden="true"></span>
  <h2 id="need-title">Why build a separate lab?</h2>
<p class="section-intro">A Via Wash employee cannot sign in. Is the problem with the computer, the network, or their account? IT needs a place to investigate each possibility without experimenting on live systems.</p>
<p class="section-text">The lab design separates the Windows server, which will provide identity and DNS services, from the employee workstation that will use them. Both are intended to run on a dedicated virtual network, independent of the everyday host network for lab testing.</p>
<div class="architecture" aria-label="Planned laboratory components">
  <div class="architecture-root"><strong>Windows laptop</strong><span>Physical host running VirtualBox</span></div>
  <div class="architecture-branches architecture-two">
    <div class="layer"><p class="name">Windows server VM</p><p>Directory and DNS services.</p></div>
    <div class="layer"><p class="name">Employee workstation VM</p><p>Client sign-in and access tests.</p></div>
  </div>
</div>
<p class="boundary">This diagram explains the lab design at this milestone. The server VM was created here; operating system deployment and workstation validation are documented in later chapters.</p>
</section>

<section class="chapter-section" id="sizing" aria-labelledby="sizing-title">
  <span class="legacy-anchor" id="sizing-the-lab-against-the-host" aria-hidden="true"></span>
  <h2 id="sizing-title">Choose resources that fit the laptop</h2>
<p class="section-intro">The laptop must still run normally while both virtual machines are available. The server starts with a modest allocation, leaving capacity for the host and the planned Windows client.</p>
<div class="two-layer">
  <div class="layer"><p class="name">2 virtual CPUs · 4 GB RAM</p><p>A starting allocation for the server, not a production sizing recommendation.</p></div>
  <div class="layer"><p class="name">60 GB virtual disk capacity</p><p>Dynamic allocation grows the host file as the guest writes data, instead of reserving the whole capacity at once.</p></div>
</div>
<details class="tech" id="tech-host">
  <summary><span class="summary-title">View the PowerShell host assessment</span></summary>
  <div class="tech-content">
<dl class="field-list">
  <dt>Operating system</dt><dd>Windows Home laptop</dd>
  <dt>Processor</dt><dd>AMD Ryzen 5 5600H · six cores, twelve logical processors</dd>
  <dt>Virtualisation</dt><dd>Enabled in firmware</dd>
  <dt>Reported physical memory</dt><dd>27.85 GiB</dd>
  <dt>Host C: volume</dt><dd>150.61 GiB free of 475.69 GiB at assessment</dd></dl>
<p>These are the assessment values, not a claim about the current free space. Dynamic disk allocation does not eliminate storage use; guest writes still consume space on the host.</p>
  </div>
</details>
</section>

<section class="chapter-section" id="vm" aria-labelledby="vm-title">
  <span class="legacy-anchor" id="preparing-the-server-vm" aria-hidden="true"></span>
  <h2 id="vm-title">Prepare the first server</h2>
<p class="section-intro">VirtualBox was installed and its management interface opened successfully. The server virtual machine, named VW-DC01, was configured with the selected hardware and disk.</p>
{% include case-evidence.html image="/assets/evidence/via-wash-it-support/04-vm-hardware.png" title="Server VM hardware settings" alt="VirtualBox hardware panel showing 4096 MB of memory, two CPUs and the unchecked EFI option." caption="The actual wizard shows the selected processor, memory and firmware settings." %}<details class="tech" id="tech-disk">
  <summary><span class="summary-title">View the disk and installation-media configuration</span></summary>
  <div class="tech-content">
{% include case-evidence.html image="/assets/evidence/via-wash-it-support/05-vm-dynamic-disk.png" title="Virtual disk configuration" alt="VirtualBox disk panel showing a new 60.00 GB VDI with full pre-allocation unchecked." caption="Full pre-allocation was disabled so the disk file can grow as needed. An unrelated disk filename is masked." single=true %}<dl class="field-list">
  <dt>VirtualBox</dt><dd>7.2.22</dd>
  <dt>Virtual hardware</dt><dd>2 vCPUs · 4096 MB RAM · EFI disabled</dd>
  <dt>Disk format</dt><dd>New VDI, 60 GB capacity; full pre-allocation disabled</dd>
  <dt>Installation media</dt><dd>Microsoft Evaluation Center, Windows Server 2025 Standard Evaluation · build 26100.32230</dd>
  <dt>Wizard guest profile</dt><dd>Windows Server 2022 (64-bit); unattended installation disabled</dd></dl>
<p>The guest profile is a VirtualBox setting, not evidence that Windows Server 2022 was installed. The deployed edition is recorded in the next milestone.</p>
  </div>
</details>
</section>

<section class="chapter-section" id="recap" aria-labelledby="recap-title">
  <span class="legacy-anchor" id="implementation-status-and-handoff" aria-hidden="true"></span>
  <h2 id="recap-title">What this demonstrates</h2>
<div class="recap"><h3>Quick revision</h3><ul>
<li><strong>Virtualisation:</strong> creates a safe, separate environment for practising enterprise IT support.</li>
<li><strong>Resource sizing:</strong> reserves capacity for the host and additional virtual machines.</li>
<li><strong>Dynamic storage:</strong> balances a guest’s virtual disk capacity with the host’s available space.</li></ul></div>
<p class="boundary"><strong>Evidence boundary:</strong> the wizard screenshots establish the selected configuration; VM creation was confirmed by the lab record. Server installation and directory promotion are covered in the next chapter.</p>
</section>
