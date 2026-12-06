# Startup and shutdown

For background on booting and firmware interfaces, see
[Booting and firmware resources](../resources.md#booting-and-firmware).

On a modern Windows PC, firmware initializes the hardware and starts
Windows Boot Manager. The boot manager reads Boot Configuration Data (BCD)
to choose a Windows installation and boot options. Windows Boot Loader then
loads the kernel and required boot-start components.

## On this page

<!-- toc -->

## From firmware to sign-in

A simplified UEFI startup sequence is:

1. UEFI firmware initializes hardware and selects a boot entry.
2. Windows Boot Manager reads the BCD store and selects a loader entry.
3. Windows Boot Loader loads the Windows kernel, HAL, and required drivers.
4. The kernel initializes core subsystems and starts the Session Manager.
5. Windows starts system services and presents the sign-in experience.
6. After sign-in, user-session processes and the configured shell start.

Details vary by firmware mode, Windows release, device configuration, and
security features. Secure Boot can verify components in the boot chain when
enabled and supported; it does not by itself guarantee that the running
system is secure.

## Sign-in, sleep, and shutdown

Windows sign-in authenticates a user and establishes a session with that
user's security identity and profile. Fast startup, when enabled, combines
shutdown with a hibernation-based kernel session so the next startup can be
faster; it differs from a full shutdown and from restarting.

Sleep keeps a session available while using low power; hibernation saves
system state to storage and powers down. Availability and behavior depend
on hardware, firmware, power settings, and Windows edition. Before
maintenance that requires a fresh system start, use **Restart** or the
documented full-shutdown procedure rather than assuming sleep or fast
startup has reset the kernel.
