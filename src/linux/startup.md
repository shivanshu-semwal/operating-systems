# Startup and shutdown

For background on booting, firmware interfaces, bootloaders, and partition
layouts, see [Booting and firmware resources](../resources.md#booting-and-firmware).
The [Linux booting process](../resources.md#booting-and-firmware) is a general
overview; the sequence below describes common Linux startup stages.

> A high-level view of how a Linux system starts.

```mermaid
flowchart TD
    power["Power on"] --> firmware{"Firmware"}
    firmware -->|"BIOS: checks hardware and reads boot code"| bios["Boot code on boot device<br/>[often MBR on legacy systems]"]
    firmware -->|"UEFI: starts an EFI boot application"| uefi["EFI System Partition"]
    bios --> loader["Bootloader<br/>[e.g. GRUB]"]
    uefi --> loader

    loader -->|"selects an OS and loads"| kernel["Linux kernel"]
    loader -. "may also load" .-> initramfs["initramfs / initrd"]
    kernel -->|"starts with initramfs, if provided"| early["Early userspace<br/>loads drivers and finds the root filesystem"]
    initramfs --> early
    early -->|"mounts the real root filesystem<br/>and hands off to PID 1"| init["Init system (PID 1)<br/>[e.g. systemd]"]
    kernel -->|"without an initramfs, starts PID 1<br/>after mounting the root filesystem"| init

    init -->|"starts services for the selected target"| services["System services"]
    init -->|"if a graphical target is selected"| dm["Display manager<br/>[e.g. SDDM]"]
    dm -->|"login starts"| session["User session"]
    session -->|"starts configured programs"| apps["Desktop and user applications"]
```

With systemd, targets describe the system state to start. Common targets include
`poweroff.target`, `rescue.target`, `multi-user.target`, `graphical.target`,
`reboot.target`, and `emergency.target`. Older SysV init systems used runlevels;
directories such as `/etc/rc3.d/` contain scripts for those systems.
