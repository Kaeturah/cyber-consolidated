---
title: Employee Onboarding and Role-Based Access Management
eyebrow: Milestone 03 · Employee access
kind: topic
topic: employee-onboarding-and-role-based-access-management
order: 30
status: Implemented
summary: A new Finance Assistant receives a domain account and role-based access to a departmental file share. Server-side configuration is recorded and workstation access testing remains pending.
permalink: /via-wash-it-support/employee-onboarding-and-role-based-access-management/
---

## A new starter in Finance

Via Wash has recruited a Finance Assistant for its Canary Wharf office. The employee needs a domain account and a secure shared location for financial documents. Finance staff must be able to create, edit and delete their working files, while IT retains control of resource permissions. Employees in other departments have no business requirement for the Finance share.

The account and file access were configured on `VW-DC01` in the simulated enterprise lab, building on the [centralised identity infrastructure]({{ '/via-wash-it-support/centralised-identity-infrastructure/' | relative_url }}). The employee's name, sign-in identifiers and internal DNS namespace are omitted from the public record.

## Creating the domain account

In Active Directory Users and Computers, the account was created under the Finance organisational unit (OU) within Via Wash's Users structure. Departmental OUs organise directory objects and provide a boundary for delegated administration and Group Policy links. Membership of a Finance OU alone grants no file access.

The onboarding configuration record identifies the following employee properties and account settings. The actual sign-in identifiers and password are withheld.

| Employee or account setting | Recorded configuration | Business purpose |
| --- | --- | --- |
| OU placement | Via Wash → Users → Finance | Manage Finance accounts together and support department-specific policies. |
| Employee name and logon name | [redacted] | Provide an individual identity for sign-in and accountability. |
| Description and job title | Finance Assistant | Help support staff identify the employee's role. |
| Department | Finance | Identify the team that authorises resource access. |
| Office | Canary Wharf | Provide context for site-specific support and administration. |
| Company | Via Wash | Identify the simulated organisation. |
| Initial password | Temporary password · value withheld | Establish the account before its first use. |
| User must change password at next logon | Enabled | Require the employee to replace the temporary password on first sign-in. |

The account was created for an authorised starter. The password should be handed over securely to the intended employee. Completion of the first password change will be verified from the workstation.

## Departmental security groups and AGDLP

The employee remains a member of the default `Domain Users` group and was added to `VW-GG-Finance-Users`. Two groups in the Security Groups OU separate the employee's business role from access to the Finance resource.

| Group | Scope and type | Purpose |
| --- | --- | --- |
| `VW-GG-Finance-Users` | Global, Security | Collect authorised Finance accounts from the domain. |
| `VW-DL-Finance-Modify` | Domain local, Security | Hold the permissions needed to modify the Finance folder. |

The Global group is a member of the Domain Local group. This follows AGDLP (Accounts → Global groups → Domain Local groups → Permissions). Security groups can be used in access control lists. [Microsoft's Active Directory security group guidance](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/understand-security-groups) explains how scope determines membership and resource permissions.

{% include flow.html label="AGDLP membership and permission assignment for Finance" steps="A · Finance Assistant account|G · VW-GG-Finance-Users|DL · VW-DL-Finance-Modify|P · Finance share and folder" notes="Individual domain account in the Global group.|Global security group nested in the Domain Local group.|Domain Local security group assigned to the resource ACLs.|SMB Change and NTFS Modify for Finance documents." %}

When another authorised Finance Assistant joins, IT can add the account to the Global group without editing the file server permissions. A change of role can be handled by reviewing and updating group membership. The nesting separates department membership from the resource access level and reduces individual permission exceptions.

## Securing departmental files

The lab stores Finance documents in `C:\ViaWashShares\Finance` on `VW-DC01`. Using the domain controller as a file host simplifies this isolated exercise. A dedicated file server would separate that workload from domain services in a production deployment.

The folder initially inherited general permissions from its parent. Inheritance was disabled at the Finance folder and the inherited entries were converted into explicit permissions so that the broad `Users` and `CREATOR OWNER` entries could be removed while retaining the administration and system entries. The Finance resource group was granted **Modify**, applying to the folder, subfolders and files.

The share is registered as `Finance` and can be reached using the UNC path `\\VW-DC01\Finance`. General share access was removed. Authorised Finance members have Change at the SMB share level and Modify on the NTFS folder. Administrators retain the access needed to administer the resource, and SYSTEM retains full NTFS access for Windows services.

| Principal | SMB share | NTFS folder |
| --- | --- | --- |
| `VIAWASH\VW-DL-Finance-Modify` | Change | Modify |
| `BUILTIN\Administrators` | Full | Full Control |
| `NT AUTHORITY\SYSTEM` | No separate share entry | Full Control |

SMB permissions govern network access to the share. NTFS permissions govern the underlying files and folders, including access made locally. An employee connecting over SMB must be permitted by both layers. Change and Modify allow Finance staff to work with documents, including deleting them, without granting the ability to change the resource's permissions or take ownership through those access grants. This applies least privilege to the stated business requirement.

## Configuration and PowerShell evidence

The Active Directory configuration record confirms account creation, Finance group membership and nesting of the Global group in the Domain Local group. The following selected lines come from the actual PowerShell session on `VW-DC01`. They retain the isolated lab group names and folder path. User-specific identities and unrelated console information are excluded.

**SMB share registration and access**

```powershell
Get-SmbShareAccess -Name Finance
```

```text
Name    ScopeName AccountName                  AccessControlType AccessRight
----    --------- -----------                  ----------------- -----------
Finance *         BUILTIN\Administrators       Allow             Full
Finance *         VIAWASH\VW-DL-Finance-Modify Allow             Change
```

The returned permissions confirm that the Finance share is registered and that its access list contains only the Administrators group and the designated Finance resource group.

**NTFS access and inheritance**

```powershell
icacls C:\ViaWashShares\Finance
```

```text
C:\ViaWashShares\Finance BUILTIN\Administrators:(OI)(CI)(F)
                         NT AUTHORITY\SYSTEM:(OI)(CI)(F)
                         VIAWASH\VW-DL-Finance-Modify:(OI)(CI)(M)

Successfully processed 1 files; Failed processing 0 files
```

`(OI)` marks object inheritance for files, `(CI)` marks container inheritance for subfolders, `(F)` indicates Full Control and `(M)` indicates Modify. The lack of an `(I)` marker shows these entries on the Finance folder are explicit. Their inheritance flags allow the permissions to propagate to child objects that inherit normally. See [Microsoft's icacls reference](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/icacls).

Together, the two outputs confirm the configured share and folder access lists. The Active Directory configuration is recorded from the onboarding exercise, while user sign-in and effective access still require validation using the employee's own security context.

## Workstation validation and handover

The account, nested groups and shared resource are prepared. The following end-to-end checks remain pending until a Windows 11 workstation is joined to the domain.

| Test | Expected result | Status |
| --- | --- | --- |
| Domain sign-in with the new account | The employee authenticates and is prompted to replace the temporary password. | Pending |
| Finance share connection | The employee can open `\\VW-DC01\Finance` using the domain identity. | Pending |
| File operations | The employee can read, create, modify and delete a disposable test file. | Pending |
| Permission administration | The employee cannot alter the Finance folder's permissions using their ordinary group membership. | Pending |
| Unauthorised departmental account | An account outside the authorised Finance groups cannot open the share. | Pending |

This next stage will verify whether the configured access works for an actual employee and whether the departmental boundary is enforced before handing the resource over for use.
