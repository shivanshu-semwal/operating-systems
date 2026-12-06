# Operating system resources

These references cover concepts shared across operating systems. Wikipedia
articles are useful starting points for terminology and further references;
for implementation details, consult the relevant operating-system or
filesystem documentation.

## Filesystems

- [File system](https://en.wikipedia.org/wiki/File_system) — overview of how data is organized and accessed on storage.
- [Comparison of file systems](https://en.wikipedia.org/wiki/Comparison_of_file_systems) — comparison of features across filesystem implementations.
- [File Allocation Table (FAT)](https://en.wikipedia.org/wiki/File_Allocation_Table) — family of filesystems used in various removable-media and compatibility scenarios.

## Booting and firmware

- [Booting](https://en.wikipedia.org/wiki/Booting) — general overview of the startup process.
- [Linux booting process](https://en.wikipedia.org/wiki/Booting_process_of_Linux) — an overview of Linux startup; use distribution and bootloader documentation for implementation details.
- [Firmware and booting topic index](https://en.wikipedia.org/wiki/Template:Firmware_and_booting) — a collection of related topics and references.

Firmware implementations can be proprietary, open source, or a mixture of both. "Custom firmware" describes a modified or independently developed implementation, not a separate interface standard; its licensing and hardware support vary.

### Firmware interfaces and standards

- [UEFI](https://en.wikipedia.org/wiki/UEFI) — modern firmware interface specification for booting and platform services.
- [ACPI](https://en.wikipedia.org/wiki/ACPI) — standard for operating-system discovery and management of platform configuration and power features.

### Firmware implementations

- [American Megatrends (AMI)](https://en.wikipedia.org/wiki/American_Megatrends) — firmware vendor; the article is an overview, not product documentation.

### Bootloaders

- [GNU GRUB](https://en.wikipedia.org/wiki/GNU_GRUB) — widely used bootloader, including on many Linux distributions.

### Partition tables and boot partitions

- [GUID Partition Table (GPT)](https://en.wikipedia.org/wiki/GUID_Partition_Table) — partition table format commonly used with UEFI systems.
- [Master Boot Record (MBR)](https://en.wikipedia.org/wiki/Master_boot_record) — legacy partitioning and boot-record format.
- [Apple Partition Map (APM)](https://en.wikipedia.org/wiki/Apple_Partition_Map) — partition scheme used by older Apple systems.
- [EFI System Partition (ESP)](https://en.wikipedia.org/wiki/EFI_system_partition) — a partition used by UEFI systems to store boot applications and related files.
- [BIOS boot partition](https://en.wikipedia.org/wiki/BIOS_boot_partition) — a partition GRUB may use for embedding on certain BIOS/GPT installations; it is not the same as an ESP.
- [`/boot` in the Filesystem Hierarchy Standard](https://refspecs.linuxfoundation.org/FHS_3.0/fhs/ch03s05.html) — directory for static files used by the boot loader; whether it is a separate filesystem is distribution- and installation-dependent.

### Boot recovery

- [Super Grub2 Disk](https://www.supergrubdisk.org/) — a bootable recovery tool for detecting and starting operating systems. Verify downloads and read the project's current documentation before using it.

For platform-specific filesystem information, see [Linux filesystems](linux/filesystems.md)
and [Windows filesystems](windows/filesystems.md).

For the platform startup sequences, see [Linux startup](linux/startup.md)
and [Windows startup](windows/startup.md).

## Languages, locales, and internationalization

These references describe standards and shared data used by operating
systems and applications. A standard defines conventions; each platform
implements them through its own settings, libraries, and language packages.

- [POSIX.1-2024: Locale](https://pubs.opengroup.org/onlinepubs/9799919799/basedefs/V1_chap07.html) — locale categories and their effects on POSIX utilities and interfaces.
- [IETF BCP 47 (RFC 5646)](https://www.rfc-editor.org/rfc/rfc5646) — language tags such as `en-US` and `hi-IN`; tags identify languages and optional subtags, but do not by themselves define formatting behavior.
- [Unicode Common Locale Data Repository (CLDR), UTS #35](https://www.unicode.org/reports/tr35/) — locale data and rules for dates, times, numbers, currencies, calendars, collation, and related internationalization behavior.
- [Unicode Standard](https://www.unicode.org/standard/standard.html) — universal character encoding and text-processing foundation.
- [Unicode normalization, UAX #15](https://www.unicode.org/reports/tr15/) — standard normalization forms for equivalent Unicode text representations.

See the platform guides for [Linux](linux/localization.md) and
[Windows](windows/localization.md) configuration.
