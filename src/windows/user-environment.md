# User environment and applications

The Windows user environment includes the desktop shell, user profile,
command-line shells, terminal applications, and per-user settings.
Configuration and available features vary by Windows version and edition.

## On this page

<!-- toc -->

## User profiles and environment variables

A user profile is commonly stored under `C:\Users\NAME`, but profile paths
can be changed or redirected. It contains personal folders and per-user
application settings. `%USERPROFILE%`, `%APPDATA%`, and `%LOCALAPPDATA%`
refer to common profile locations; applications should use known folders or
these variables rather than assuming every account is in `C:\Users`.

Environment variables are name-value pairs inherited by processes. `%PATH%`
helps Windows locate executables; PowerShell accesses environment variables
through `$env:NAME`, for example `$env:USERPROFILE`.

## Command shells and terminals

A **shell** interprets commands; a **terminal** provides an interface for
text input and output. Windows includes Command Prompt (`cmd.exe`) and
Windows PowerShell. PowerShell 7 (`pwsh`) is a newer, cross-platform
PowerShell release and can be installed alongside Windows PowerShell 5.1.
They differ in runtime, compatibility, and module availability.

Windows Terminal is a terminal application that can host Command Prompt,
PowerShell, and WSL distributions. It is not itself a shell. Other terminal
applications exist, but check whether a project is maintained and obtain
software from its official publisher.

## PowerShell

PowerShell is both a command-line shell and a scripting language. Unlike
traditional text-only pipelines, PowerShell commonly passes structured
objects between commands. `$PSVersionTable` reports the running version and
edition:

```powershell
$PSVersionTable
Get-Command Get-Process
Get-Help Get-Process
```

Variables begin with `$`; Boolean literals are `$true` and `$false`.
PowerShell supports multiline strings and interpolation:

```powershell
$name = "Windows"
if ($name -eq "Windows") {
    Write-Output "Hello, $name"
}
```

Use `Get-Help` and command-specific documentation for syntax and parameters.
PowerShell has separate output streams, including verbose, warning, error,
and debug output; debug messages are not normally displayed unless requested
or enabled for the current session.

PowerShell profiles are scripts loaded for combinations of user and host.
Use `$PROFILE` to see the current-user/current-host profile path, and the
other `$PROFILE` properties to inspect related profile paths. Locations
differ between Windows PowerShell 5.1 and PowerShell 7, so use the variable
instead of hard-coding a path.

Create a profile file if it does not exist:

```powershell
$profileDirectory = Split-Path -Parent $PROFILE
New-Item -ItemType Directory -Path $profileDirectory -Force
New-Item -ItemType File -Path $PROFILE -Force
```

Execution policy controls how PowerShell loads scripts; it is not a security
boundary. Do not set it to `Unrestricted` system-wide just to run a profile.
Review `Get-ExecutionPolicy -List` and Microsoft's `about_Execution_Policies`
documentation before changing policy. On managed systems, policy may be
controlled by an administrator.

Modules can be installed from repositories such as the PowerShell Gallery.
Check the publisher and module details before installing code, especially
when using administrator privileges:

```powershell
Find-Module NAME
Install-Module -Name NAME -Scope CurrentUser
```

## Desktop customization and automation

Windows supports desktop settings, keyboard shortcuts, launchers, and
automation tools. Examples such as AutoHotkey or third-party launchers are
optional applications, not built-in operating-system components. Review
their permissions and source, and be cautious with scripts that run commands
as an administrator.

## Optional system utilities

Microsoft's [Sysinternals suite](https://learn.microsoft.com/sysinternals/)
contains diagnostic and administrative tools. Examples include Process
Explorer for process inspection, Process Monitor for file/Registry/process
activity, Autoruns for startup entries, and RAMMap for memory use. These
tools expose detailed system data and some can make powerful changes; obtain
them from Microsoft and understand a tool before using it. They complement
built-in tools rather than replacing basic diagnostics or backups.

Windows language preferences, regional formats, and keyboard/input methods
are covered in [Languages, locales, and input](localization.md).
