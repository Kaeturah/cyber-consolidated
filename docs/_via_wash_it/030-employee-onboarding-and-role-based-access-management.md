---
title: Employee Onboarding and Role-Based Access Management
eyebrow: Employee onboarding & access management
kind: topic
topic: employee-onboarding-and-role-based-access-management
order: 30
status: Implemented
summary: A Finance Assistant receives a domain account and role-based file access. The domain workstation and access tests demonstrate the practical outcome.
permalink: /via-wash-it-support/employee-onboarding-and-role-based-access-management/
headline: Getting a new Finance employee ready for work
lead: Imagine joining Via Wash on your first day. You need a working computer, your own account and access to the documents your team uses — without exposing confidential files to other departments.
section_nav:
- id: account
  label: Employee account
- id: permissions
  label: Department access
- id: workstation
  label: Workstation setup
- id: tests
  label: Testing the access
- id: recap
  label: Quick revision
facts:
- title: Windows 11 domain sign-in
  note: Completed in the lab
- title: Finance file access works
  note: File operations confirmed by the lab operator
- title: HR access blocked
  note: Denial verified by screenshot
layout: via-wash-chapter
---

<section class="chapter-section" id="account" aria-labelledby="account-title">
  <span class="legacy-anchor" id="creating-the-employees-domain-identity" aria-hidden="true"></span>
        <h2 id="account-title">Create the employee's account</h2>
        <p class="section-intro">Instead of setting up a separate local account on every computer, Via Wash created a centrally managed account in Active Directory. IT support can manage that identity from one place.</p>
        <p class="section-text">The Finance Assistant was placed in the Finance organisational unit (OU), a container used to organise employees by department.</p>
        <details class="tech" id="tech-account">
          <summary><span class="summary-title">View the Active Directory configuration</span></summary>
          <div class="tech-content">
            <p>The account was created using Active Directory Users and Computers (ADUC). The department, job title, office (Canary Wharf) and description were configured.</p>
            <span class="code-label">Directory structure (simplified)</span>
            <pre><code>Via Wash
└── Users
    └── Finance
        └── Finance Assistant account</code></pre>
            <p>The account retained the default Domain Users membership. A temporary password was issued and a change at the next logon was required. The first-logon password change itself was not independently verified during this onboarding exercise.</p>
            <p>Organisational units help organise directory objects, delegate administration and target Group Policy. An OU by itself does not grant file access.</p>
          </div>
        </details>
      </section>



<section class="chapter-section" id="permissions" aria-labelledby="permissions-title">
  <span class="legacy-anchor" id="managing-departmental-access" aria-hidden="true"></span><span class="legacy-anchor" id="securing-departmental-files" aria-hidden="true"></span><span class="legacy-anchor" id="validating-resource-permissions" aria-hidden="true"></span>
        <h2 id="permissions-title">Give the right people the right access</h2>
        <p class="section-intro">A Finance employee needs Finance documents. An HR employee does not. Instead of assigning permissions to each person individually, IT support grants access through groups.</p>
        <p class="section-text">This makes joining, moving departments and leaving the company easier to manage. In Active Directory this approach is called <button class="definition" type="button" aria-expanded="false" aria-controls="def-agdlp">AGDLP <span class="info" aria-hidden="true">ⓘ</span></button>.</p>
        <div class="term-explainer" id="def-agdlp"><strong>AGDLP:</strong> Accounts go into Global Groups, which are nested inside Domain Local Groups. The Domain Local Group receives the resource Permissions.</div>
        <ol class="flow" aria-label="Finance access model, from employee identity to shared folder">
          <li><span class="flow-title">Finance Assistant</span><span class="flow-caption">Employee account</span></li>
          <li><span class="flow-title">Finance staff</span><span class="flow-caption">Global group</span></li>
          <li><span class="flow-title">Finance file access</span><span class="flow-caption">Domain Local group</span></li>
          <li class="target"><span class="flow-title">Finance folder</span><span class="flow-caption">Modify permissions</span></li>
        </ol>
        <p class="section-text">Think of it like two doors. One controls who can enter the network share; the other controls what they can do with the files.</p>
        <div class="two-layer">
          <div class="layer"><p class="name">Share permissions (SMB)</p><p>Control access through the network.</p><p class="setting">Finance group: <strong>Change</strong></p></div>
          <div class="layer"><p class="name">Folder permissions (NTFS)</p><p>Control what users can do with files and folders.</p><p class="setting">Finance group: <strong>Modify</strong></p></div>
        </div>
        <p class="section-text">Together, these settings allow authorised Finance staff to create, read, edit and delete documents without giving them administrative control through those permission assignments.</p>
        <details class="tech" id="tech-access">
          <summary><span class="summary-title">View the groups and folder configuration</span></summary>
          <div class="tech-content">
            <p>The Finance Assistant belongs to the Global security group <code>VW-GG-Finance-Users</code>, which is nested inside the Domain Local resource group <code>VW-DL-Finance-Modify</code>.</p>
            <dl class="field-list">
              <dt>Network share</dt><dd><code>\\VW-DC01\Finance</code></dd>
              <dt>Folder path</dt><dd><code>C:\ViaWashShares\Finance</code></dd>
              <dt>SMB</dt><dd>Server Message Block: the Windows network file-sharing protocol.</dd>
              <dt>NTFS</dt><dd>The Windows file system; its permissions control access to the underlying files and folders.</dd>
              <dt>Finance group</dt><dd>Change at the share, Modify on the folder.</dd>
              <dt>Administrators</dt><dd>Full share access and Full Control at NTFS.</dd>
              <dt>SYSTEM</dt><dd>NTFS Full Control.</dd>
            </dl>
            <p>The folder initially inherited broader permissions from its parent. Inheritance was disabled and existing entries converted to explicit permissions. Broad Users and CREATOR OWNER entries were removed.</p>
            <p>The share is hosted on the domain controller in this isolated lab. In production, a dedicated file server would normally separate file services from domain services.</p>
          </div>
        </details>
        <details class="tech" id="tech-validation">
          <summary><span class="summary-title">View the PowerShell validation and actual outputs</span></summary>
          <div class="tech-content">
            <h3>Inspect the share permissions</h3>
            <span class="code-label">PowerShell command</span><pre><code>Get-SmbShareAccess -Name Finance</code></pre>
            <span class="code-label">Selected output from the lab</span><pre><code>Name    ScopeName AccountName                      AccessControlType AccessRight
Finance *         BUILTIN\Administrators            Allow             Full
Finance *         VIAWASH\VW-DL-Finance-Modify       Allow             Change</code></pre>
            <p>Finance has Change access, while Administrators have Full access.</p>
            <h3>Inspect the underlying folder permissions</h3>
            <span class="code-label">Command</span><pre><code>icacls C:\ViaWashShares\Finance</code></pre>
            <span class="code-label">Selected output from the lab</span><pre><code>C:\ViaWashShares\Finance BUILTIN\Administrators:(OI)(CI)(F)
                        NT AUTHORITY\SYSTEM:(OI)(CI)(F)
                        VIAWASH\VW-DL-Finance-Modify:(OI)(CI)(M)

Successfully processed 1 files; Failed processing 0 files</code></pre>
            <p>(M) means Modify, (F) means Full Control. (OI) allows inheritance to files and (CI) to subfolders that inherit normally. The entries are explicit on the Finance folder. These outputs confirm the configured permissions; the employee's actual access still needs a workstation test.</p>
          </div>
        </details>
      </section>



<section class="chapter-section" id="workstation" aria-labelledby="workstation-title">
  <span class="legacy-anchor" id="preparing-the-employee-workstation" aria-hidden="true"></span>
        <h2 id="workstation-title">Prepare the employee's workstation</h2>
        <p class="section-intro">An account is only useful if the employee can sign in. A Windows 11 virtual workstation was connected to the lab network, configured to use the domain controller for DNS, joined to the domain and restarted.</p>
        <p class="section-text">The Finance Assistant then signed in with their business identity rather than a separate local account.</p>
        {% include case-evidence.html image="/assets/evidence/via-wash-it-support/domain-workstation-session.png" title="Windows 11 employee session" alt="Windows 11 Start menu in an active session with the account identity permanently masked." caption="The screenshot corroborates an active Windows session after the recorded domain sign-in. Identity masked; the domain join and account context come from the lab record." %}
        <details class="tech" id="tech-workstation">
          <summary><span class="summary-title">View the workstation and network configuration</span></summary>
          <div class="tech-content">
            <dl class="field-list">
              <dt>Workstation</dt><dd>VW-PC01</dd>
              <dt>Operating system</dt><dd>Windows 11 Enterprise Evaluation</dd>
              <dt>DHCP</dt><dd>Automatically assigned IPv4 settings.</dd>
              <dt>DNS</dt><dd>Domain controller at <code>192.168.50.10</code>; enables Active Directory service discovery.</dd>
              <dt>Domain join</dt><dd>Workstation registered with Active Directory, restarted, and signed in with the employee's business account.</dd>
            </dl>
            <p>Centralised authentication now provides a foundation for managing security policies. Dedicated computer OU placement and Group Policy application were not validated during this exercise.</p>
          </div>
        </details>
      </section>



<section class="chapter-section" id="tests" aria-labelledby="tests-title">
  <span class="legacy-anchor" id="testing-departmental-access" aria-hidden="true"></span>
        <h2 id="tests-title">Does the access actually work?</h2>
        <p class="section-intro">The settings look correct, but that alone is not enough. Via Wash tested the folder from the employee's workstation, using two different accounts.</p>
        <div class="test-cards">
          <div class="test">
            <div class="test-head"><h3>Finance employee · authorised access</h3><span class="status"><span aria-hidden="true">✓</span> Successful</span></div>
            <p>The employee opened the Finance share and created, opened, edited, saved and deleted a disposable test file. These operations were confirmed by the lab operator; a separate screenshot was not captured.</p>
          </div>
          <div class="test">
            <div class="test-head"><h3>HR employee · unauthorised access</h3><span class="status"><span aria-hidden="true">✓</span> Denied as intended</span></div>
            <p>A separate HR account outside the Finance access groups tried to open the same share. Windows refused the connection.</p>
            {% include case-evidence.html image="/assets/evidence/via-wash-it-support/finance-share-denied.png" title="Finance share access denied" alt="Windows network error stating that the user does not have permission to access the Finance share on the isolated lab server." caption="The error shows the failed connection to the Finance share. Its HR test context comes from the lab record." single=true %}
          </div>
        </div>
        <p class="boundary">The tests demonstrate authorised and unauthorised access. They do not independently establish that ordinary Finance users cannot change the folder's permission entries; permission administration was not separately tested.</p>
      </section>



<section class="chapter-section" id="recap" aria-labelledby="recap-title">
  <span class="legacy-anchor" id="operational-outcome" aria-hidden="true"></span>
        <h2 id="recap-title">What this demonstrates</h2>
        <div class="recap">
          <h3>Quick revision</h3>
          <ul>
            <li><strong>Active Directory:</strong> creates and centrally manages the employee's domain identity.</li>
            <li><strong>Group-based access:</strong> links employee roles to folder permissions instead of granting access person by person.</li>
            <li><strong>SMB and NTFS:</strong> work together to control network access and file operations.</li>
            <li><strong>Workstation validation:</strong> checks that an authorised user can work and an unauthorised user is blocked.</li>
          </ul>
        </div>
        <p class="boundary"><strong>Not validated in this onboarding exercise:</strong> initial forced password change, dedicated workstation OU placement, Group Policy application and permission administration. Later account-support and offboarding tests are documented separately.</p>
      </section>
