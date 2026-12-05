# Security and permissions

Linux security combines kernel access controls, user and group identities,
system services, and distribution policy. No single feature makes a system
secure on its own; security depends on keeping software updated and
configuring access according to the system's purpose.

## On this page

<!-- toc -->

## Users, groups, and file permissions

Processes run with user and group credentials. Ordinary accounts should be
used for daily work; administrative tasks can be performed through
controlled privilege elevation such as `sudo`, where configured.

Traditional Unix file permissions define access for the file's owner, its
group, and other users. Each category can have read, write, and execute
permissions. For directories, these permissions govern listing entries,
creating or removing entries, and traversing the directory.

```sh
ls -l FILE
chmod 640 FILE
chown USER:GROUP FILE
```

The example `640` grants read/write to the owner, read to the group, and no
permissions to others. Check the target path before using `chmod` or
`chown`; recursive permission changes can break services or expose private
files.

**Access control lists (ACLs)** can express permissions beyond the basic
owner/group/other model. Tools such as `getfacl` and `setfacl` can inspect
and modify ACLs when the filesystem and distribution support them.

### User and group administration

Each account has a user ID (UID) and primary group ID (GID). Supplementary
groups can grant access to shared files or system functions. Inspect the
current identity and group memberships with:

```sh
id
id USER
getent passwd USER
getent group GROUP
```

`getent` queries configured name-service sources, which may include local
files, directory services, or other providers. `/etc/passwd` contains
account records and home-directory and shell fields; password hashes are
stored separately in the protected `/etc/shadow` file on systems using
shadow passwords. `/etc/group` records local group information. Do not edit
these databases directly; use the distribution's account-management tools.

Common account commands include `adduser` (an interactive helper available
on some distributions) and `useradd` (a lower-level tool). Their behavior
and defaults vary, so check the local manual page. For example, on systems
where `useradd -m` is supported, it requests creation of a home directory:

```sh
sudo useradd -m USER
sudo passwd USER
```

Use the distribution's documented procedure to create service accounts;
service accounts commonly have restricted login shells and no interactive
password. `usermod` modifies account properties, and `passwd` changes
passwords. `chage` manages password-aging policy, but expiration policy
should follow the site's security requirements rather than arbitrary
defaults.

Group membership can be changed with `usermod -aG GROUP USER` on systems
that provide that tool. The `-a` append option matters: omitting it while
using `-G` can replace the user's supplementary group list. A new login
session is usually needed before the change is reflected in that user's
processes. `groupadd`, `groupmod`, and `groupdel` manage local groups.
`gpasswd` can manage group membership and group settings on systems that
provide it. Prefer individual user and group membership over shared group
passwords.

`last` reports login records from the system's accounting database when
available. Its output is historical information, not proof that an account
is currently active.

Account lock and expiration controls vary and are not interchangeable. For
example, locking a password may prevent password authentication without
disabling other configured authentication methods. Use the distribution's
account-management documentation to disable an account safely, and verify
its keys, active sessions, scheduled tasks, and service dependencies before
removing it.

### Administrative privileges with `sudo`

`sudo` runs a command with privileges granted by the system's sudoers policy.
Avoid using the root account for ordinary work and run only the specific
administrative command that is needed.

The `sudo` group is commonly used on Debian-derived systems, while `wheel`
is common on Fedora and Arch; configuration varies. Add users to privileged
groups only when they should have administrative access. To edit sudoers
policy, use `visudo`, which checks syntax before saving:

```sh
sudo visudo
```

In sudoers syntax, a username rule starts with the username; a group rule
starts with `%` followed by the group name. Do not copy example rules
without understanding their scope, and do not edit the file with a regular
text editor.

### Special permission bits

In addition to read, write, and execute bits, Unix permissions include
set-user-ID, set-group-ID, and the sticky bit. Their effects depend on the
file type and filesystem. Set-user-ID programs can run with the file
owner's effective identity, so privileged executables require careful
review. Set-group-ID on a directory commonly causes new entries to inherit
the directory's group. The sticky bit on a shared writable directory
restricts who can remove or rename entries.

These are powerful controls, not routine permission fixes. Do not set
set-user-ID or set-group-ID on custom programs to work around access
problems. Prefer supported service configuration and narrowly scoped
permissions.

`ls -l` displays special bits using `s`, `S`, `t`, or `T` in permission
positions. ACLs may add a `+` marker in some `ls` implementations; use
`getfacl` to inspect the actual entries.

## Privilege and capabilities

The root account has broad administrative authority. `sudo` can authorize
specific users to run selected commands with elevated privileges and can
record administrative activity, depending on configuration. Review a command
before running it with `sudo`; privilege elevation does not make an unsafe
command safe.

Linux **capabilities** divide some traditionally root-only powers into
separate privileges. Services can sometimes be configured with only the
capabilities they need rather than running with full root authority.
Capabilities are advanced configuration and should be granted narrowly.

## Mandatory access control

Mandatory access control systems apply policy in addition to ordinary file
permissions. Common examples include **SELinux** and **AppArmor**. SELinux
uses labels and policy; AppArmor commonly uses per-program profiles. Which
system is enabled and how it is managed depends on the distribution.

If an application is denied access, inspect the relevant policy and logs
rather than disabling the security system or applying broad permissions.
Access-control tools can report denials that are not obvious from `ls -l`
alone.

## Isolation and service security

Linux provides mechanisms used to isolate processes, including namespaces,
cgroups, seccomp filters, and privilege controls. Containers combine several
of these mechanisms but still share the host kernel; containerization is not
equivalent to running a separate operating system or automatically a strong
security boundary.

Services should run with only the privileges and network access they need.
Remove or disable services that are not required, restrict administrative
access, and use the distribution's supported service and firewall controls.
See [Processes and scheduling](processes.md) and
[Networking](networking.md) for related concepts.

## Updates, encryption, and secure boot

Apply security updates from trusted repositories using the distribution's
supported package manager. Keep backups of important data and test recovery
procedures; updates and hardware failures can both affect availability.

Disk encryption can protect data at rest if a device is lost or stolen, but
does not protect data while the system is unlocked. Secure Boot can verify
parts of the boot chain when correctly configured and supported; it does not
replace account security, updates, or application controls. Configuration
and availability vary by hardware and distribution.
