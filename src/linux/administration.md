# Administration and updates

Linux administration includes installing updates, managing services and
users, monitoring system health, and protecting data with backups. The
available tools vary among distributions and init systems, so use the
distribution's documentation for system-specific procedures.

## On this page

<!-- toc -->

## Getting help

Manual pages document commands, configuration files, system calls, and other
interfaces. Use `man NAME` to open a page; where names overlap, specify its
section with `man SECTION NAME`. For example, `man 5 passwd` opens the
documentation for the `passwd` file format, while `man 1 passwd` describes
the user command.

Use `apropos KEYWORD` (equivalent to `man -k KEYWORD`) to search manual-page
descriptions, and `whatis NAME` (equivalent to `man -f NAME`) for a brief
summary. Manual-page sections and available documentation depend on the
distribution and installed packages.

## Updating the system

Use the distribution's package manager to update software from configured
repositories. Review repository sources and pending changes before confirming
an upgrade, especially on production systems. Avoid downloading replacement
system libraries or mixing packages from unrelated releases.

Package-manager commands differ by distribution; see
[Application installation](application-installation.md) for examples. Some
updates require a restart of a service or the system. Follow the distribution's
guidance and ensure important data is backed up before major upgrades.

## Managing services

Many distributions use systemd to start and supervise services. Common
commands include:

```sh
systemctl status SERVICE
sudo systemctl start SERVICE
sudo systemctl stop SERVICE
sudo systemctl enable SERVICE
sudo systemctl disable SERVICE
```

Starting a service affects the current session; enabling it configures it to
start automatically at boot. These are separate actions. Not all Linux
systems use systemd, and service-management commands differ on other init
systems. Do not enable services without understanding why they are needed.

## Logs and system information

On systemd systems, `journalctl` reads logs collected by the systemd journal:

```sh
journalctl -b
journalctl -u SERVICE
journalctl -k -b
```

These show current-boot logs, logs for a service, and kernel messages from
the current boot. Other distributions may use different logging tools or
store logs under `/var/log`. Logs can contain sensitive information; handle
and share them with care.

Useful system inspection commands include:

```sh
uname -a
df -h
lsblk
free -h
uptime
hostnamectl
```

They show kernel and system information, filesystem space, block devices,
memory summaries, and uptime/load averages. Interpret output in context:
available commands and fields vary by distribution and installed tools.

`uname -s`, `uname -r`, and `uname -m` report the kernel name, release, and
machine architecture. `hostnamectl` displays system identity and, on
supported systems, can change the static hostname. Use the distribution's
documented procedure when changing a system hostname:

```sh
sudo hostnamectl set-hostname HOSTNAME
```

### Date, time, and locale

`date` displays the current date and time. On systems using systemd,
`timedatectl list-timezones` lists known time zones and `timedatectl
set-timezone ZONE` selects one. Use the exact time-zone identifier shown by
the system. `locale` displays the current locale settings; `locale -a` lists
locales available on the system.

Clock synchronization and locale configuration can be managed differently
across distributions. Prefer the system's settings tools instead of editing
generated configuration files directly.

## Users, permissions, and routine care

Create personal accounts for daily work and use administrative privileges
only when needed. Review group membership and access to shared files,
especially on multi-user systems. Protect remote administrative access and
disable accounts and services that are no longer required.

Check disk space and service health before a system runs out of resources.
Use the distribution's recommended tools for storage maintenance, firewall
configuration, and security updates rather than copying generic commands
without understanding their effects.

## Backups and recovery

Back up important personal data and system configuration to a separate
location. A backup on the same disk may be lost with the system. For
important systems, keep more than one copy, protect backups from unauthorized
access, and periodically test that files can be restored.

Before a major upgrade or storage change, confirm that a recent backup is
available and that you know how to recover. Filesystem snapshots can help
with some rollback scenarios but are not a substitute for an independent
backup.

## Automation and scheduled work

Recurring tasks can be scheduled with cron, systemd timers, or other tools.
The available scheduler and its behavior vary by distribution. Prefer
documented mechanisms, use absolute paths where required, and arrange
logging and error reporting so a failed scheduled task is noticed.

### Cron and one-time tasks

A user crontab can be viewed or edited with `crontab -l` and `crontab -e`.
The five time fields are minute, hour, day of month, month, and day of week:

```text
* * * * * command
*/15 * * * * command
0 6 * * * command
```

These examples run every minute, every fifteen minutes, and daily at 06:00,
respectively. Cron uses the environment and time-zone behavior of the
installed cron service, which may differ from an interactive shell. Use
absolute paths and redirect or otherwise manage output so failures are
visible.

The `at` utility can schedule a one-time command if its service is installed
and enabled. Availability and syntax vary; review the scheduled command
before submitting it.
