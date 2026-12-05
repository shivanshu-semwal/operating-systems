# Devices and drivers

Windows uses device drivers to let the operating system and applications
communicate with hardware. Plug and Play discovers supported devices and
coordinates driver installation and configuration. Drivers can be supplied
through Windows Update, included with Windows, or provided by a hardware
manufacturer.

## On this page

<!-- toc -->

## Device Manager

Device Manager presents hardware and driver status in a graphical interface.
It can show device properties, driver details, and reported problems. A
warning icon can indicate a driver or device issue, but the code and device
properties should be checked before changing drivers.

PowerShell can list devices when the relevant Windows module and permissions
are available:

```powershell
Get-PnpDevice
Get-PnpDevice -PresentOnly
```

The exact output depends on Windows version and installed modules.

## Driver installation and updates

Prefer drivers distributed through Windows Update or the device
manufacturer's official support channel. Match the driver to the exact
device model and Windows version. Avoid third-party driver-download sites
and unsigned driver packages unless a documented, trusted workflow requires
them.

Updating or removing a driver can make a device stop working. Create a
recovery path before changing storage, display, network, or boot-critical
drivers, and use a signed driver where required by Windows security policy.

## Firmware and removable devices

Firmware is code used by a device and is distinct from its Windows driver.
Some firmware updates are delivered by the device manufacturer or through
Windows Update; follow the device-specific instructions and ensure power is
stable during an update.

USB and other removable devices may appear and disappear dynamically.
Safely eject storage when the system or device requires it, and do not
unplug a device while data is being written. Device behavior can depend on
hardware, firmware, driver version, and Windows power-management settings.
