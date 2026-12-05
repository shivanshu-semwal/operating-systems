# Filesystems and storage

Windows organizes storage into volumes that are commonly assigned drive
letters such as `C:`. A drive letter is a mount point, not a guarantee that
the volume is a separate physical disk. Windows also supports mounted
folders and volumes without drive letters.

For general filesystem references, see
[Operating system resources](../resources.md#filesystems).

## On this page

<!-- toc -->

## Common locations

A typical Windows installation contains directories such as:

| Location | Typical purpose |
| --- | --- |
| `C:\Windows` | Windows system files and components |
| `C:\Program Files` | Applications installed for the system, commonly 64-bit applications on 64-bit Windows |
| `C:\Program Files (x86)` | Common location for 32-bit applications on 64-bit Windows |
| `C:\ProgramData` | Shared application data for all users |
| `C:\Users\NAME` | A user's profile and personal folders |
| `%APPDATA%` | Per-user roaming application data, usually under `AppData\Roaming` |
| `%LOCALAPPDATA%` | Per-user local application data, usually under `AppData\Local` |

These are conventions, not universal installation paths. Windows can be
installed on a different volume, applications can choose other locations,
and profile folders can be redirected. `System32` is the system directory
for native system binaries; on 64-bit Windows, filesystem redirection also
supports 32-bit applications. Avoid inferring architecture solely from a
directory name.

Windows stores user-specific configuration and data in the profile rather
than treating the entire profile as interchangeable with documents. Use
known folders and environment variables where appropriate instead of
hard-coding a specific user's path.

`AppData\Local` is generally machine-specific and is not ordinarily included
in roaming-profile synchronization. `AppData\Roaming` is intended for
settings that may roam when the environment is configured to support it; it
does not guarantee that data will sync between every Windows device.
`AppData\LocalLow` is used by some applications running with lower integrity
and restricted access. Per-user fonts are commonly installed under
`%LOCALAPPDATA%\Microsoft\Windows\Fonts`. Exact usage depends on the
application and Windows configuration.

## Filesystems and volumes

NTFS is the standard general-purpose Windows filesystem for many system and
fixed data volumes. See the [NTFS overview](https://en.wikipedia.org/wiki/NTFS)
for a general introduction. Windows also supports filesystems such as FAT32
and exFAT, which are commonly used for removable storage and cross-device
compatibility. Filesystem features, file-size limits, permissions, and
compatibility differ.

Disk Management provides a graphical view of disks, partitions, and
volumes. PowerShell storage cmdlets can inspect storage configuration, for
example:

```powershell
Get-Volume
Get-Disk
Get-Partition
```

## DiskPart caution

`diskpart` is a command-line utility for managing disks, partitions, and
volumes. Commands such as `clean`, `delete partition`, and `format` can
destroy access to data. The old note that `clean` “repairs” a drive was
incorrect: it removes partition and volume formatting information from the
selected disk; it is not a repair command.

Before any destructive disk operation, verify the disk identity, back up
important data, and consult current Microsoft documentation. Do not copy
commands that select a disk and clean or format it without understanding
exactly which disk is selected. For ordinary formatting tasks, use Disk
Management or the documented workflow for the intended device.

## File paths and names

Windows paths commonly use backslashes, such as `C:\Users\NAME\Documents`.
File Explorer and many APIs support long paths, but older applications may
have path-length limitations. Windows filesystems are generally
case-preserving but case-insensitive by default; per-directory case
sensitivity can be enabled in some configurations.

Files and directories have security descriptors that control access. See
[Security and permissions](security.md) for NTFS permissions and access
control.
