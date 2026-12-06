# How Linux desktop environments work

A Linux desktop environment is not a single program and does not replace the
operating system. It is a set of user-session programs, shared desktop
services, and interfaces to system services. A distribution assembles these
parts and determines which services and defaults are available.

This chapter describes common responsibilities rather than one mandatory
architecture. GNOME, KDE Plasma, lightweight desktops, window managers, and
Wayland compositors make different choices. See the dedicated
[GNOME](gnome.md) and [KDE Plasma](kde-plasma.md) guides for examples.

## A layered view

A simplified interactive session can be understood as these layers:

1. **Hardware and kernel** provide input/output devices, graphics, audio,
   networking, filesystems, and process isolation through drivers and
   kernel interfaces.
2. **System services** manage shared resources such as login sessions,
   devices, network connections, power, audio, mounting, and privileged
   operations.
3. **Display session** includes a compositor or display server, window
   management, input routing, and rendering.
4. **Desktop shell and settings** provide the panels, launcher, overview,
   notifications, settings tools, and session controls users interact with.
5. **Applications** use toolkits, desktop APIs, portals, and system
   services to present user-facing tasks.

These are logical layers, not strict process boundaries. Components may be
combined, replaced, or absent, and services may be provided by the
distribution rather than the desktop project.

## What the desktop environment presents

The desktop environment is responsible for a coherent user experience. A
full desktop commonly provides or integrates:

- **Session startup and lifecycle:** select and start a desktop session,
  launch required components, handle logout, and respond to session or
  system shutdown requests.
- **Display and window interaction:** manage windows, workspaces, focus,
  screen layout, scaling, compositing, and display configuration. In
  Wayland sessions, the compositor is also the display server and controls
  which clients can access input and output.
- **Shell and navigation:** panels, menus, application launching, search,
  notifications, status indicators, and window switching.
- **Settings interfaces:** let users configure displays, input, appearance,
  accessibility, sound, network connections, power behavior, and accounts
  where supported.
- **Application integration:** expose app menus, launchers, file associations,
  default applications, icons, MIME type handling, and application metadata.
- **Accessibility and localization:** support assistive technologies,
  keyboard navigation, screen readers, translated interface text, and
  regional settings.
- **Session security UX:** screen locking, authentication prompts, and
  confirmation for sensitive operations. These interfaces must correctly
  use the underlying security and session services; a visual prompt alone
  does not enforce security.

A window manager or compositor can be a useful environment by itself, but a
complete desktop typically requires more than window placement and a panel.

## What the desktop should use or coordinate

Many operations should be performed by a system service or a well-defined
platform interface rather than implemented directly in the shell:

| Need | Common Linux service or interface | Desktop's role |
| --- | --- | --- |
| User login and session tracking | Display manager, PAM, `systemd-logind` or another session manager | Start the session, present the session choice, and integrate lock/logout behavior |
| Privileged system changes | **Polkit** and a system service | Show an authentication agent prompt when requested; call the service through its API |
| Device discovery and device nodes | Kernel, udev, device-specific services | Display devices and request permitted actions |
| Network connections | NetworkManager or another network service | Provide controls and status UI; do not configure hardware behind the service's back |
| Audio devices and routing | PipeWire, WirePlumber, or another audio stack | Provide volume and device-selection controls |
| Power and battery state | Kernel interfaces and power-management services | Show status and request policy changes |
| Removable media and mounts | udisks2, system services, kernel/filesystem tools | Present mount/eject actions and handle errors |
| Secrets and credentials | Secret Service-compatible backend, GNOME Keyring, KWallet, or another store | Request secrets through supported APIs; avoid storing them as plain settings |
| Sandboxed app access | XDG Desktop Portal and a portal backend | Provide or select a suitable file chooser, screen sharing, or other mediated UI |
| Inter-process communication | D-Bus and documented service APIs | Export narrow APIs and call services rather than relying on private process details |
| Applications in menus | Desktop Entry Specification and MIME Applications Specification | Discover and present installed application metadata consistently |

This table lists common choices, not universal requirements. Systems without
systemd, NetworkManager, PipeWire, or a full portal implementation can use
different components. A desktop should detect capabilities and report
unavailable functions clearly rather than assuming every service exists.

## Polkit: authorization, agent, and privileged service

**Polkit** (formerly PolicyKit) is an authorization framework for allowing
unprivileged processes to ask whether a particular privileged action is
permitted. It does not itself perform the requested operation and is not a
general replacement for Unix file permissions or `sudo`.

A common request path is:

1. A desktop application requests an operation from a system service, for
   example changing a system-wide network setting.
2. The service checks whether the caller is authorized for a named action
   using Polkit.
3. The Polkit authority evaluates the action's policy, the caller's
   identity, the active session, and any applicable authorization.
4. If authentication is required, the authority asks a registered
   **authentication agent** in the user's session to display a prompt.
5. The user-facing agent authenticates the user and reports the result; the
   privileged service then either performs or refuses the operation.

The **agent** provides the interaction, while the **authority** evaluates
policy. The system service remains responsible for validating and carrying
out the operation. A desktop shell may include an agent, launch one
separately, or rely on another session component. A prompt should identify
the requested action and must not be used as a substitute for checking the
service's authorization result.

When developing a desktop, use the system's supported Polkit APIs and
authentication agent mechanism. Do not have a shell run arbitrary commands
as root, create broad permissive rules to avoid prompts, or assume a
particular action is authorized because the user is logged in. Authorization
rules are system policy and should be installed and reviewed as such.

Polkit authorization is also distinct from:

- **Login authentication**, which establishes the user's session.
- **Screen locking**, which blocks ordinary interactive use of a session.
- **Application sandbox permissions**, which restrict access to resources.
- **Unix discretionary access control**, such as file ownership and mode
  bits.

## Shared desktop standards and APIs

Freedesktop.org specifications enable interoperability between different
desktop environments and applications. Examples include:

- **Desktop Entry Specification** for application launchers and menu
  metadata.
- **XDG Base Directory Specification** for per-user configuration, data,
  and cache locations.
- **Desktop Notifications Specification** for notification requests.
- **XDG Desktop Portal** interfaces for mediated access to desktop features,
  especially for sandboxed applications.
- **D-Bus** for message-based communication between session applications
  and system services.

Support is not identical everywhere. Check the target desktop's versions,
portal backend, service implementation, and application sandboxing model.
Application developers should use toolkits or libraries where possible
rather than hand-implementing protocol details.

## If you are building a desktop environment

Start by deciding whether the goal is a shell, a window manager/compositor,
a complete desktop, or a desktop experience for a constrained device. Reuse
existing services and standards wherever possible; implementing a new
system daemon for a feature already provided by the platform increases
maintenance and security responsibilities.

### Interfaces and user experience to design

- Session onboarding, login integration, logout, restart, and shutdown.
- Window navigation, focus behavior, workspaces, panels, launchers, and
  notifications.
- Settings screens with clear descriptions, defaults, error reporting, and
  reset/recovery behavior.
- Screen lock and authentication interactions, accessible to keyboard and
  assistive-technology users.
- System controls for display, input, audio, network, power, and removable
  devices, with graceful behavior when a backend is absent.
- Application discovery, launching, default applications, file selection,
  and app-to-desktop integration.
- Localization, accessibility, keyboard layouts, scaling, multiple monitors,
  and a range of input methods.

These interfaces are not purely cosmetic: they must communicate service
state accurately, handle denied requests, and avoid implying that a
security-sensitive action succeeded before the service confirms it.

### Platform behavior to integrate

- A graphics and input stack: choose whether to build on an existing
  Wayland compositor/window manager or support X11. A new Wayland compositor
  takes on substantial protocol, input, rendering, security, and hardware
  integration work.
- Session management, process supervision, environment setup, and
  `XDG_CURRENT_DESKTOP`/session metadata where applicable.
- D-Bus service discovery and documented APIs for system services.
- Polkit checks and an authentication agent for authorized privileged
  actions; privileged actions themselves belong in narrow, validated
  services.
- Portals for mediated access from sandboxed apps, plus an appropriate
  portal backend.
- Audio, network, power, device, and removable-media services, using
  established APIs and handling missing or differently configured services.
- Secret storage integration that does not expose credentials in ordinary
  settings or logs.
- Desktop entries, MIME associations, autostart behavior, notifications,
  accessibility APIs, and XDG data/configuration conventions.

### Engineering and maintenance

Plan for component boundaries, documented APIs, startup ordering, crash
recovery, upgrades, configuration migration, and compatibility with
applications from other desktops. Define which project owns each daemon and
service, how security updates are delivered, and how the environment behaves
when optional components are missing. Test under both Wayland and X11 if
both are supported, with multiple distributions, hardware, language/input
settings, accessibility tools, and sandboxed applications.

## Further reading

- [Polkit reference manual](https://polkit.pages.freedesktop.org/polkit/)
- [XDG Desktop Portal documentation](https://flatpak.github.io/xdg-desktop-portal/)
- [Desktop Entry Specification](https://specifications.freedesktop.org/desktop-entry/latest/)
- [Desktop Notifications Specification](https://specifications.freedesktop.org/notification-spec/latest/)
- [D-Bus documentation](https://www.freedesktop.org/wiki/Software/dbus/)
- [GNOME](gnome.md) and [KDE Plasma](kde-plasma.md) implementation examples
