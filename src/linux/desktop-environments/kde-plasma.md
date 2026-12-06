# KDE Plasma

**KDE Plasma** is a desktop environment developed by the KDE community. It
is highly configurable and is used by many Linux distributions. KDE is the
community and wider software ecosystem; Plasma is the desktop product. A
distribution packages and configures Plasma and may select different
applications, defaults, and release versions.

## KDE, Plasma, and KDE Frameworks

These related names refer to different parts of the ecosystem:

- **KDE** is the international community that develops free software.
- **Plasma** is KDE's workspace and desktop shell. Plasma Desktop is the
  desktop edition; other Plasma variants have targeted other device types.
- **KDE Frameworks** are libraries and services used by KDE applications
  and also by software outside the Plasma desktop.
- **KDE Gear** is a collection of KDE applications. Apps such as Dolphin,
  Konsole, and Kate can often run outside Plasma, although integration may
  differ.

A typical Plasma Desktop session includes the Plasma shell, **KWin** as
window manager and compositor, System Settings, background services, and
optional KDE applications. **Discover** is an application-management
interface; **KRunner** provides search and command launching. The exact
components vary by release and distribution.

## A brief history

The KDE project began in 1996, and the first KDE release followed in 1998.
KDE 4 introduced a major workspace redesign and the Plasma workspace
concept. Plasma 5, released in 2014, began a new generation of the desktop
using Qt 5. Plasma 6, released in 2024, moved the desktop and much of its
software stack to Qt 6 and continued the transition toward Wayland.

KDE's releases and distributions' adoption schedules are separate. A
distribution may retain an older Plasma version, add patches, or choose
different defaults.

## How settings are stored

Many KDE applications use **KConfig**, a configuration framework that
usually stores user settings as text files under the XDG configuration
directory, commonly `~/.config`. For example, Plasma and KDE applications
may use files such as `kdeglobals`, `plasmarc`, or `kwinrc`; names and
contents depend on the applications and versions installed.

KConfig files commonly use an INI-like structure with groups and key-value
pairs. Prefer the application's settings interface or supported KDE
configuration tools instead of editing files while the application is
running. Applications can rewrite their settings on exit, and undocumented
keys may be renamed or removed between releases.

For basic inspection, a user can list configuration files and read a
specific file:

```sh
ls ~/.config
```

KDE also provides command-line tools such as `kreadconfig6` and
`kwriteconfig6` in applicable Frameworks versions. Their availability and
command syntax can differ across distributions and releases; check the
installed manual pages before changing values.

Not all KDE applications use KConfig, and Plasma configuration is not
limited to `~/.config`. Application data, caches, state, and downloaded
content may be stored in other XDG locations. A settings-file copy alone is
not a full backup of a user's desktop.

## Passwords and secrets: KWallet

**KWallet** is KDE's wallet service for managing passwords and other
application secrets. Applications can request access to wallet entries
through wallet interfaces rather than storing credentials in normal
configuration files. **KWalletManager** can be used to view and manage
wallets, applications allowed to use them, and wallet passwords.

Wallets are encrypted with a wallet password. Depending on the user's
configuration and authentication integration, a wallet may be unlocked
during login or prompt when an application requests access. A locked screen
does not encrypt an already-unlocked wallet against processes in the user's
session.

Secret-storage integrations differ across applications, Plasma versions,
and distributions. The freedesktop.org Secret Service API is a shared
D-Bus interface with GNOME Keyring and KWallet contributors, but that does
not mean every application uses the same service or that all backends behave
identically. Check which service is running and the application's
documentation before migrating secrets.

Keep the wallet password available when migrating or restoring wallet data.
Do not assume that copying a wallet file alone is enough to recover its
contents or that ordinary home-directory backups protect secrets from
someone who can access an unlocked session.

## Widgets, panels, and customization

Plasma's panels, launchers, desktop layout, and **widgets (Plasmoids)** are
configurable. Widgets can display information or provide controls directly
on a panel or desktop. Themes, global themes, icons, colors, fonts, and
shortcuts can be managed through System Settings and KDE's customization
ecosystem.

Widgets and themes are separately maintained software. Check compatibility
with the installed Plasma major version and use trusted sources. Changes to
the desktop shell can make older widgets or themes incompatible after an
upgrade.

## Applications and integration

KDE applications commonly use Qt and KDE Frameworks. GTK and other
toolkit-based applications can run in Plasma, but may need additional theme
integration or portal components for a consistent look and behavior.

KDE components communicate through D-Bus and shared desktop services.
Portals can provide mediated file selection and desktop access for sandboxed
applications. Actual integration depends on installed portal backends,
toolkits, Wayland/X11 session, and application packaging.

## Further reading

- [KDE Plasma](https://kde.org/plasma-desktop/)
- [KDE UserBase: Plasma](https://userbase.kde.org/Plasma)
- [KDE Wallet Manager handbook](https://docs.kde.org/stable_kf6/en/kwalletmanager/kwalletmanager/index.html)
- [KDE UserBase: KDE Wallet Manager](https://userbase.kde.org/KDE_Wallet_Manager)
- [KDE Developer documentation](https://develop.kde.org/docs/)
- [KDE Frameworks API documentation](https://api.kde.org/frameworks/)
- [Secret Service API](https://specifications.freedesktop.org/secret-service/latest/)
