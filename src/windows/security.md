# Security and permissions

Windows security combines user and group identities, access-control lists,
privilege boundaries, platform protections, and update mechanisms. Exact
features depend on Windows edition, hardware, and configuration.

## On this page

<!-- toc -->

## Accounts and elevation

Windows accounts can be local or connected to an identity provider such as
Microsoft Entra ID or a Microsoft account. Use a standard account for daily
work where practical. **User Account Control (UAC)** prompts when an
operation requests elevation; approving a prompt grants elevated authority
to that operation, so verify the application and request first.

Built-in and administrative groups grant powerful permissions. Do not add
accounts to administrator groups unless they need that access. On managed
devices, organization policy may determine account and elevation settings.

## NTFS permissions

NTFS uses security descriptors and access-control entries (ACEs) to describe
which users or groups may perform actions on files and directories.
Permissions can be inherited from parent directories and can allow or deny
specific operations. The effective access can be more complex than the
permissions shown in a single properties dialog.

Use File Explorer's Security tab or supported tools to inspect permissions.
Changing ownership or access-control entries recursively can expose data or
break applications; understand inheritance and existing entries before
making changes.

## Platform protections

Windows includes protections such as Microsoft Defender Antivirus,
Microsoft Defender Firewall, Secure Boot support, and features such as
BitLocker device encryption on supported editions and hardware. Availability
and defaults vary. Encryption protects data at rest when configured
correctly, but does not protect an unlocked session from an authorized or
compromised process.

Use Windows Update and trusted software sources to keep the operating system
and applications current. Keep recovery information for encrypted devices
securely available; losing a recovery key can make data inaccessible.

## Registry and system configuration

The Windows Registry is a hierarchical configuration database used by
Windows and by applications that choose to store settings there. The
Registry Editor (`regedit`) and command-line tools can view or change
registry data, but editing the wrong value can make applications or Windows
unreliable.

Back up relevant data and follow authoritative documentation before changing
registry values. Prefer supported Settings pages, Group Policy, or
application configuration interfaces where available. See
[Administration and updates](administration.md) for registry structure and
safe inspection practices.
