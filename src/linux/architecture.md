# Architecture

> A high-level view of the components in a GNU/Linux operating system.

```mermaid
flowchart TD
    boot["<b>Bootloader</b><br/>[GRUB, rEFInd]"] -->|"loads kernel and optional initramfs"| kernel["<b>Kernel</b>"]
    kernel <-->|"controls via drivers"| hardware["<b>Hardware</b>"]
    kernel -->|"initializes the system, then starts PID 1"| init["<b>Init system</b><br/>[systemd, SysV init]"]
    init -->|"starts and supervises"| services["<b>System services</b>"]

    init -->|"starts"| dm["<b>Display manager</b><br/>[GDM, SDDM, LightDM]"]
    dm -->|"login starts a session"| session["<b>User session</b>"]
    dm -. "often starts or coordinates the greeter/display stack" .-> display["<b>Display system</b><br/>[X11 server (e.g. Xorg) OR Wayland compositor (also window manager)]"]
    session -->|"choose a desktop setup"| choice{"<b>Session type</b>"}
    choice --> de["<b>Desktop environment</b><br/>[GNOME, KDE Plasma, Xfce, LXDE, MATE]"]
    choice --> wm["<b>Standalone X11 window manager</b><br/>[i3, bspwm, awesome, Openbox, dwm, xmonad]"]
    de -->|"provides desktop; commonly includes a window manager or compositor"| gui["<b>Graphical applications</b>"]
    wm -->|"arranges application windows"| gui

    session --> shell["<b>Shell</b><br/>[bash, zsh, fish, csh]"]
    shell -->|"runs commands"| cli["<b>Command-line applications</b>"]

    gui -->|"connects to"| display
    display -->|"uses kernel graphics drivers"| kernel
    gui -. "may use" .-> toolkit["<b>Widget toolkits</b><br/>[GTK, Qt]"]
    gui -. "may use for IPC" .-> bus["<b>D-Bus</b><br/>[session and system buses]"]
    services -. "may use for IPC" .-> bus
```
