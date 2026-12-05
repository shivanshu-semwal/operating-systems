# Administration and updates

Windows administration includes system updates, services, event logs,
storage and account configuration, and recovery. Administrative tools and
available policies vary by edition and organizational management.

## On this page

<!-- toc -->

## Updates and system information

Windows Update delivers operating-system and, depending on configuration,
driver updates. Review restart requests and preserve a recovery path before
major updates. On managed devices, update timing may be controlled by an
organization.

Settings, Task Manager, and built-in management consoles provide system
information. PowerShell can query common details:

```powershell
Get-ComputerInfo
Get-Service
Get-WinEvent -LogName System -MaxEvents 20
```

Some properties and event logs require elevation. Event logs may include
usernames, paths, and other sensitive information; review them before
sharing.

## Services and scheduled tasks

The Services console and `Get-Service` can inspect services. Starting,
stopping, or changing startup configuration can affect Windows and
applications; follow vendor or Microsoft guidance and check service
dependencies before changes.

Task Scheduler manages recurring and event-triggered tasks. Review the
program, arguments, trigger, and security context before creating or
enabling a task, particularly if it runs with elevated privileges.

## Registry

The Registry is a hierarchical database for Windows and application
configuration. Major predefined roots include:

- `HKEY_LOCAL_MACHINE` (`HKLM`) for machine-wide settings.
- `HKEY_CURRENT_USER` (`HKCU`) for the current user's settings.
- `HKEY_USERS` (`HKU`) for loaded user profiles.
- `HKEY_CLASSES_ROOT` (`HKCR`) for file associations and COM registration
  views.
- `HKEY_CURRENT_CONFIG` (`HKCC`) for the current hardware profile view.

Registry keys contain subkeys and named values. Value types include strings
(`REG_SZ`), expandable strings (`REG_EXPAND_SZ`), binary data
(`REG_BINARY`), 32-bit integers (`REG_DWORD`), 64-bit integers (`REG_QWORD`),
and multi-strings (`REG_MULTI_SZ`). The roots are predefined views; much of
the underlying configuration is stored in registry hives on disk and loaded
by Windows.

`regedit` is the graphical editor; `reg query` can inspect values from a
command prompt. Export a relevant key before changes and follow trusted
documentation. Registry edits can break the system or applications, so
prefer supported settings interfaces.

## Recovery and maintenance

Keep backups of important files on separate storage or a trusted backup
service, and periodically test restoration. Ensure recovery information is
available for encrypted devices before maintenance. Use Windows recovery
options and manufacturer documentation for system repair; destructive
storage operations should be performed only after confirming the target and
backing up needed data.
