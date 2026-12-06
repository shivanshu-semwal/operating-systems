# GNOME

GNOME is a free-software desktop environment and application platform used
by many Linux distributions. It is not a Linux distribution itself: a
distribution chooses which GNOME components to package, how to configure
them, and which applications to include.

## What makes up a GNOME desktop?

GNOME is a collection of cooperating projects rather than one monolithic
program. A typical session includes:

- **GNOME Shell**, the desktop interface for the overview, workspaces,
  application launching, notifications, and system status.
- **Mutter**, the window manager and display compositor used by GNOME Shell.
  It manages windows and provides the compositor for Wayland sessions; X11
  support and behavior depend on GNOME and distribution versions.
- **Settings and system services**, including GNOME Settings, session
  management, background services, and desktop integration.
- **GNOME applications**, a suite of apps that are designed to work well
  with the desktop but can often run in other environments.
- **Developer libraries and conventions**, including GTK, GLib/GIO,
  GSettings, D-Bus services, and desktop portals.

The precise set of running components varies with the release, distribution,
and whether the session uses Wayland or X11. GNOME software can also be used
without running the full GNOME desktop.

## A brief history

The GNOME project began in 1997 as a free desktop project. GNOME 1 and 2
established a conventional panel-and-desktop environment and a broad
application and development platform. GNOME 3, released in 2011, introduced
GNOME Shell and a substantially different workflow built around the
Activities overview and workspaces. GNOME has continued to evolve through
regular releases, with changes to its interface, application platform, and
underlying technologies.

This is a high-level history rather than a complete version-by-version
chronology; distributions may ship different GNOME releases or apply their
own changes.

## How settings are stored

GNOME applications commonly use **GSettings** schemas to describe
application and desktop preferences. On many Linux installations,
**dconf** is the configuration backend used by GSettings. Settings are
identified by schema and key, and exposed to applications through APIs
rather than requiring each program to parse a shared text file.

The per-user dconf database is usually stored at
`~/.config/dconf/user`. This database is a binary database, not a file to
edit manually. The supported interfaces include:

```sh
gsettings list-schemas
gsettings list-recursively org.gnome.desktop.interface
gsettings get org.gnome.desktop.interface color-scheme
dconf read /org/gnome/desktop/interface/color-scheme
```

Schema names and keys vary across GNOME versions and installed applications.
Use `gsettings` where the schema provides the setting; `dconf` is a lower
level view of the backend. `dconf-editor` offers a graphical editor when
installed, but changing undocumented keys can lead to confusing or
unsupported configurations.

Administrators can define system defaults using dconf keyfiles under
`/etc/dconf/db/` and compile the databases with `dconf update`. A dconf
profile can combine user and system databases, and administrators can lock
specific keys. System defaults are not the same as user preferences, and
distribution policy can add additional configuration.

Not every GNOME application stores settings in dconf. Applications may use
other files under XDG configuration and data directories, keep state in a
database, or use application-specific storage. Do not treat the dconf
database as a complete backup of a user's desktop and application data.

## Passwords, keys, and secrets

**GNOME Keyring** is a user-session service and set of tools for storing
secrets such as passwords, certificates, and cryptographic keys. Applications
that support it can request secrets through a service API instead of storing
credentials directly in their ordinary settings files.

The login keyring may be unlocked during login when the desktop and
authentication stack are configured to do so. Exact behavior depends on
distribution, display manager, PAM configuration, and the user's keyring
password. Locking a screen is not a substitute for encrypting the user's
home directory or device: applications and processes running in an unlocked
session may be able to request secrets.

Use the desktop's keyring management interface to inspect or remove stored
items. Take care when backing up or migrating keyring files: the encrypted
data alone may not be usable without the corresponding password and
configuration.

## Extensions and customization

GNOME Shell extensions can add or modify parts of the desktop interface.
They are separate software projects, may depend on particular Shell
versions, and execute within a privileged part of the user's desktop
session. Review the maintainer, source, permissions, and compatibility
before installing an extension. An extension that stops working after an
upgrade may need an update from its maintainer.

Themes, icons, fonts, keyboard shortcuts, and accessibility settings are
configured through GNOME Settings, application preferences, extensions, or
user configuration. The supported customization surface changes over time;
extensions that depend on private Shell internals are more likely to break
across releases.

## Applications and integration

GNOME applications often use GTK and GNOME platform libraries, but GNOME is
not limited to GTK applications. Applications built with Qt or other
toolkits can run in a GNOME session; their theme, file dialogs, portals, and
desktop integration may differ.

GNOME uses D-Bus for communication between desktop components and services.
Desktop portals provide defined interfaces through which sandboxed
applications can request actions such as opening a file chooser or
accessing desktop features. Portal availability and behavior depend on the
session, installed portal implementation, application toolkit, and packaging
format.

## Further reading

- [GNOME project overview and history](https://www.gnome.org/about/)
- [GNOME Shell](https://wiki.gnome.org/Projects/GnomeShell)
- [GNOME System Administration Guide: dconf](https://help.gnome.org/system-admin-guide/dconf.html)
- [dconf profiles](https://help.gnome.org/system-admin-guide/dconf-profiles.html)
- [dconf keyfiles and system defaults](https://help.gnome.org/system-admin-guide/dconf-keyfiles.html)
- [GNOME Keyring project](https://wiki.gnome.org/Projects/GnomeKeyring)
- [GNOME developer portal](https://developer.gnome.org/)
- [GNOME Human Interface Guidelines](https://developer.gnome.org/hig/)
