---
title: Building a Centralised Identity Infrastructure
eyebrow: Milestone 02 · Directory services
kind: topic
topic: centralised-identity-infrastructure
order: 20
status: Implemented
summary: Via Wash now has its first Active Directory domain controller. Server-side checks validated the directory, DNS and external time synchronisation, laying the groundwork for employee and computer administration.
permalink: /via-wash-it-support/centralised-identity-infrastructure/
---

## One place to manage employee identities

In this simulated enterprise lab, Via Wash is expanding its workforce. As it adds staff, an Operations new starter needs a consistent way to sign in on a managed workstation. A manager in Finance needs to grant access to a team folder without giving the same access to every employee. IT needs to manage those accounts, computers and security settings centrally as people join, move teams or leave.

Active Directory Domain Services (AD DS) gives the local Windows environment a shared directory for users, computers and groups. Group membership can drive access to resources, while Group Policy can apply consistent settings to domain-managed computers and users.

## The deployed architecture

The Windows server prepared in the [virtual infrastructure milestone]({{ '/via-wash-it-support/virtual-infrastructure-foundation/' | relative_url }}) became the first writable domain controller in the new forest. The forest and root domain share a DNS name. The label [lab-domain] marks the masked internal namespace throughout this chapter. Lab hostnames and private addresses retain their real values. On the lab network, DNS helps clients find the controller and Windows Time keeps the server clock synchronised to support time-sensitive authentication.

<div class="note" aria-label="Deployed Via Wash directory architecture">
  <p class="note-title">Via Wash lab network · <code>192.168.50.0/24</code></p>
  <ul>
    <li>Forest and root domain · <code>[lab-domain]</code>
      <ul>
        <li>Domain controller · <code>VW-DC01</code> at <code>192.168.50.10</code>
          <ul>
            <li>Active Directory Domain Services maintains the directory and provides domain authentication.</li>
            <li>DNS resolves names and advertises the controller through service records.</li>
            <li>Windows Time Service synchronises against <code>time.windows.com</code>.</li>
          </ul>
        </li>
      </ul>
    </li>
  </ul>
</div>

| Configuration | Implemented value |
| --- | --- |
| Operating system | Windows Server 2025 Standard Evaluation |
| Server hostname | `VW-DC01` |
| Static IPv4 address | `192.168.50.10` |
| Lab subnet | `192.168.50.0/24` |
| Forest and root domain | `[lab-domain]` |
| NetBIOS domain name | `VIAWASH` |
| Forest and domain functional levels | Windows Server 2025 |
| Domain controller | Writable |
| Global Catalog | Enabled |
| DNS Server | Installed and validated |
| External NTP source | `time.windows.com` |

## Promotion and server roles

AD DS was installed through Server Manager. The configuration wizard passed its prerequisite checks, then promoted `VW-DC01` into the first domain controller in the new forest. The wizard showed a parent-zone DNS delegation warning. Subsequent checks confirmed that the lab DNS server answered internal lookups and resolved an external name.

{% include evidence.html image="/assets/evidence/via-wash-it-support/ad-review-options.png" title="Active Directory configuration" alt="AD DS configuration wizard showing a new forest, the VIAWASH NetBIOS name, Windows Server 2025 functional levels, Global Catalog and DNS." caption="Review Options records the selections for the first domain controller before promotion. The internal namespace is masked." %}

{% include evidence.html image="/assets/evidence/via-wash-it-support/ad-prerequisite-check.png" title="Promotion prerequisite checks" alt="Prerequisites Check screen reporting that all checks passed and displaying a DNS delegation warning." caption="The prerequisite checks passed. The DNS delegation warning remained visible in the detailed results. The internal namespace is masked." %}

{% include evidence.html image="/assets/evidence/via-wash-it-support/ad-promotion-in-progress.png" title="Domain controller promotion in progress" alt="AD DS installation screen showing VW-DC01 waiting for DNS installation to finish." caption="The promotion wizard was installing DNS. The post-promotion directory queries below establish the resulting configuration. The internal namespace is masked." %}

{% include evidence.html image="/assets/evidence/via-wash-it-support/ad-server-manager-roles.png" title="AD DS and DNS in Server Manager" alt="Server Manager dashboard listing AD DS and DNS among the installed roles." caption="Server Manager lists the AD DS and DNS roles following promotion." %}

## Server-side validation

| Commands executed | Observed result |
| --- | --- |
| `Get-ADDomain`, `Get-ADForest`, `Get-ADDomainController` | Returned the new domain and forest, Windows Server 2025 functional levels and a writable Global Catalog controller. |
| `Get-DnsClientServerAddress` | The server’s Ethernet interface used its local DNS resolver for IPv4. |
| `nslookup VW-DC01.[lab-domain] 192.168.50.10` | The lab DNS server returned the controller’s static address. |
| `nslookup -type=SRV _ldap._tcp.dc._msdcs.[lab-domain] 192.168.50.10` | The locator record pointed to `VW-DC01.[lab-domain]` on LDAP port `389`. |
| `nslookup microsoft.com` | Returned an external DNS answer through the server’s local resolver. |
| `net share` | `SYSVOL` and `NETLOGON` were present. |
| `w32tm /query /status` | The reported source switched from the local clock to `time.windows.com` after a successful resync. |
| `w32tm /stripchart /computer:time.windows.com /dataonly /samples:5` | Returned five offsets close to 0.418 seconds. |
| `dcdiag` | Most checks passed. `DFSREvent` and `SystemLog` reported failures associated with recorded warnings and errors. |

Selected lines from the PowerShell queries and the five values from the time-test capture:

```text
DomainMode: Windows2025Domain
ForestMode: Windows2025Forest
IsGlobalCatalog: True
IsReadOnly: False
Source: time.windows.com,0x8

Time offset (seconds)
+0.4186573
+0.4188114
+0.4180264
+0.4182339
+0.4176908
```

DFS Replication events `2212`, `2218` and `2214` recorded automatic recovery following an unexpected shutdown. No manual DFS repair was performed. The cause of the shutdown remains unconfirmed, and the wider System log findings remain open. [Microsoft’s DCDiag reference](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/dcdiag)

## Intended workstation sign-in

This is the planned sign-in flow for a domain-joined Via Wash workstation. Client-side testing is still ahead.

{% include flow.html label="Intended employee sign-in flow" steps="Employee signs in|DNS helps locate the controller|The controller authenticates the employee|Authorised resources become available" notes="An employee enters their domain credentials on a managed workstation.|The workstation uses the domain’s DNS service records to find a controller.|The controller verifies the employee’s domain identity.|Resource permissions determine which shares or services the employee can use." %}

[Microsoft’s domain controller discovery reference](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/dc-locator)

## From infrastructure to employee administration

Via Wash now has the server-side directory infrastructure needed to manage employee and computer accounts centrally. The next milestone is to reflect the business in the directory by organising departments into organisational units, creating employee accounts and using security groups to manage access. Those configurations are planned for the local Active Directory environment. A domain-joined workstation will provide the first end-to-end check of employee sign-in and access.
