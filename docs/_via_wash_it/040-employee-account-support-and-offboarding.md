---
title: Employee Account Support and Offboarding
eyebrow: Employee account support & offboarding
kind: topic
topic: employee-account-support-and-offboarding
order: 40
status: Implemented
summary: Three service desk scenarios demonstrate password-change enforcement, account lockout and disabled-account sign-in denial.
permalink: /via-wash-it-support/employee-account-support-and-offboarding/
headline: Support employees when sign-in fails — and when they leave
lead: Imagine a Finance employee arriving at work unable to sign in. IT needs to restore authorised access quickly, but it must also prevent former employees from using accounts that are no longer required.
section_nav:
- id: reset
  label: Password reset
- id: lockout
  label: Account unlock
- id: offboarding
  label: Leaver offboarding
- id: tests
  label: Test outcomes
- id: recap
  label: Quick revision
facts:
- title: Password change required
  note: Prompt shown; recovery user-confirmed
- title: Account lockout reproduced
  note: Denial shown; unlock user-confirmed
- title: Disabled account denied
  note: New sign-in blocked by Windows
layout: via-wash-chapter
---

<section class="chapter-section" id="reset" aria-labelledby="reset-title">
  <span class="legacy-anchor" id="restoring-access-after-a-password-reset" aria-hidden="true"></span>
  <h2 id="reset-title">Restore access after a forgotten password</h2>
<p class="section-intro">An employee calls the service desk: their password has been forgotten and they cannot work. In a real business, IT first verifies their identity and authorisation before changing the password.</p>
<p class="section-text">In the lab, the Finance account’s password was reset and Windows was configured to require a password change at the next logon. A temporary password should not become the employee’s permanent password.</p>
{% include case-evidence.html image="/assets/evidence/via-wash-it-support/password-change-required.png" title="Password change required" alt="Windows sign-in screen showing that the user must change their password before signing in." caption="Windows requires a password change before sign-in. The subsequent successful sign-in was confirmed by the lab operator." %}<details class="tech" id="tech-reset">
  <summary><span class="summary-title">View the account-reset configuration</span></summary>
  <div class="tech-content">
<p>Active Directory Users and Computers (ADUC) was used to reset the password and select <strong>User must change password at next logon</strong>. No password or sign-in identifier is published. The screenshot establishes the requirement; the successful recovery was user-confirmed.</p>
  </div>
</details>
</section>

<section class="chapter-section" id="lockout" aria-labelledby="lockout-title">
  <span class="legacy-anchor" id="repeated-failures-and-account-lockout" aria-hidden="true"></span>
  <h2 id="lockout-title">Unlock an account without changing its password</h2>
<p class="section-intro">What if the employee still knows the correct password but Windows refuses to let them sign in? Repeated incorrect attempts may trigger an <button class="definition" type="button" aria-expanded="false" aria-controls="def-lockout">account lockout <span class="info" aria-hidden="true">ⓘ</span></button>.</p>
<div class="term-explainer" id="def-lockout"><strong>Account lockout:</strong> a temporary restriction on authentication after repeated failed sign-in attempts.</div>
<p class="section-text">A reset is not always the answer. The lab configured a lockout policy, intentionally submitted incorrect credentials, and observed a locked-account message. The account was unlocked without resetting the password; successful sign-in with the existing password was confirmed by the lab operator.</p>
{% include case-evidence.html image="/assets/evidence/via-wash-it-support/account-lockout.png" title="Windows account lockout" alt="Windows sign-in screen reporting that the referenced account is currently locked out and may not be logged on to." caption="The workstation refused sign-in because the account was locked. The manual unlock and recovery were confirmed during the exercise." %}<details class="tech" id="tech-lockout">
  <summary><span class="summary-title">View the domain lockout policy and unlock action</span></summary>
  <div class="tech-content">
<dl class="field-list">
  <dt>Account lockout threshold</dt><dd>5 invalid attempts</dd>
  <dt>Account lockout duration</dt><dd>15 minutes</dd>
  <dt>Reset counter after</dt><dd>15 minutes</dd>
  <dt>Administrator lockout</dt><dd>Enabled; enforcement against an administrator not tested</dd></dl>
<p>The values were configured through Group Policy Management for this lab, not recommended as a universal production baseline. The exact failed-attempt count and automatic unlock timing were not independently measured.</p>
<p>The account was manually unlocked through the Account tab in ADUC, without resetting its password. For recurring lockouts in a real environment, IT would also investigate saved credentials and other possible sources of repeated failures.</p>
  </div>
</details>
</section>

<section class="chapter-section" id="offboarding" aria-labelledby="offboarding-title">
  <span class="legacy-anchor" id="removing-access-when-an-employee-leaves" aria-hidden="true"></span>
  <h2 id="offboarding-title">Remove access when someone leaves</h2>
<p class="section-intro">Imagine the Finance Assistant leaving Via Wash. Their account should no longer be able to authenticate, but deleting it immediately could remove records needed for a later review.</p>
<ol class="flow flow-three" aria-label="Directory offboarding actions">
  <li><span class="flow-title">Disable the account</span><span class="flow-caption">Block new domain sign-in</span></li>
  <li><span class="flow-title">Remove Finance group</span><span class="flow-caption">Remove role-based membership</span></li>
  <li class="target"><span class="flow-title">Move to Disabled Accounts</span><span class="flow-caption">Retain and organise the account</span></li>
</ol>
<p class="section-text">The account was disabled and moved to the Disabled Accounts organisational unit. Removal from the Finance access group was confirmed by the lab operator. Windows then refused a new sign-in.</p>
{% include case-evidence.html image="/assets/evidence/via-wash-it-support/disabled-account-sign-in.png" title="Disabled account sign-in denied" alt="Cropped Windows message confirming that the account has been disabled and advising the user to contact the system administrator." caption="The new sign-in was denied after disablement; the directory object was retained." single=true %}<details class="tech" id="tech-offboarding">
  <summary><span class="summary-title">View offboarding actions and remaining access considerations</span></summary>
  <div class="tech-content">
<p>The Finance access group is <code>VW-GG-Finance-Users</code>. The account was retained rather than deleted. Moving the account into a Disabled Accounts OU organises the objects; OU placement alone does not revoke access. Account expiry is also not account deletion.</p>
<p>In a real business, IT must follow the approved offboarding process, review existing sessions, file ownership and data retention, and confirm access revocation across relevant services. These were not independently tested in this lab.</p>
  </div>
</details>
</section>

<section class="chapter-section" id="tests" aria-labelledby="tests-title">
  <h2 id="tests-title">What the service desk tests established</h2>
<div class="test-cards">
  <div class="test"><div class="test-head"><h3>Forgotten password</h3><span class="status">Recovered</span></div><p>The password-change requirement is screenshot-supported; subsequent sign-in was confirmed by the lab operator.</p></div>
  <div class="test"><div class="test-head"><h3>Known password, locked account</h3><span class="status">Recovered</span></div><p>The lockout is screenshot-supported. Manual unlock and successful sign-in with the existing password were user-confirmed.</p></div>
  <div class="test"><div class="test-head"><h3>Departing employee</h3><span class="status">New sign-in blocked</span></div><p>The denial is screenshot-supported. Finance membership removal was user-confirmed and the account was retained.</p></div>
</div>
</section>

<section class="chapter-section" id="recap" aria-labelledby="recap-title">
  <span class="legacy-anchor" id="operational-outcome" aria-hidden="true"></span>
  <h2 id="recap-title">What this demonstrates</h2>
<div class="recap"><h3>Quick revision</h3><ul>
<li><strong>Password reset:</strong> restores access when a credential is forgotten, with a required change where configured.</li>
<li><strong>Unlock:</strong> may restore sign-in without changing a known password.</li>
<li><strong>Disable:</strong> blocks new domain authentication without deleting the directory record.</li>
<li><strong>Offboarding:</strong> must address access memberships and other access paths, not just one account flag.</li></ul></div>
<p class="boundary"><strong>Not validated:</strong> automatic unlock, administrator lockout, account expiry, existing session termination, post-removal Finance share access, file retention/transfer, audit events and ticket records.</p>
</section>
