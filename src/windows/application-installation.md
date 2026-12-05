# Application installation

Windows applications can be installed through Microsoft Store, Windows
Package Manager (`winget`), an organization's software portal, or a
publisher's installer. Prefer trusted sources and keep applications updated.
Installation may be per-user or system-wide; the application and installer
determine its location and update behavior.

## On this page

<!-- toc -->

## Windows Package Manager

`winget` is Microsoft's command-line package manager for Windows. It can
search configured sources, display package information, install packages,
and upgrade installed applications. The package source, package identity,
installer, and requested permissions matter, so inspect them before
installing:

```powershell
winget search NAME
winget show PACKAGE
winget install PACKAGE
winget list
winget upgrade
```

`PACKAGE` should identify the intended package, preferably using its
publisher and package ID when names are ambiguous. Check the prompts and
installer details before confirming.

## Other package managers and repositories

Other Windows package managers include **Scoop** and **Chocolatey**. They
use their own manifests, repositories, and trust/update models; they are
third-party tools rather than the Windows system package database. Follow
their official documentation and inspect package definitions and sources
before installation.

**NuGet** is primarily a package manager for .NET libraries and development
dependencies, while the **PowerShell Gallery** distributes PowerShell
modules, scripts, and related resources. They are not general replacements
for installing desktop applications. See [User environment and
applications](user-environment.md) for PowerShell modules.

## Installers and safe practices

Publishers may provide MSIX packages, traditional executable installers, or
other formats. Download installers from the publisher or a trusted
distribution channel. Verify signatures or checksums when the publisher
provides a verification method, and review requested elevation before
approving it.

Avoid installing software from unknown mirrors or disabling security
protections to force an installer to run. Check whether an application
updates itself, through Store, winget, an organization, or a separate
updater to avoid managing duplicate installations.
