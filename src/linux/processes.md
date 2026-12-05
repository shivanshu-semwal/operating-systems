# Processes and scheduling

A **process** is a running program together with its execution state and
resources. Linux gives each process an isolated virtual address space, a
process identifier (PID), credentials, open file descriptors, and other
kernel-managed state. A process can contain one or more **threads** that share
its address space and many of its resources.

## On this page

<!-- toc -->

## Creating and identifying processes

When a program starts, Linux creates a process context and loads the program
into it. Shells commonly start programs by creating a child process and then
replacing its program with the requested command. The new process inherits
some state from its parent, such as the working directory and environment,
unless it changes that state.

Every process has a PID and a parent process ID (PPID). The initial userspace
process is PID 1; on many distributions this is `systemd`, though other init
systems are available. If a parent exits before its child, the child is
reparented to an appropriate process, commonly PID 1 or a configured
subreaper.

Useful commands for inspecting processes include:

```sh
ps -ef
ps -o pid,ppid,stat,comm -p 1234
top
```

Replace `1234` with a PID. `ps` provides a snapshot; `top` updates
continuously. Process details are also exposed through `/proc/<PID>/`, a
kernel-provided interface rather than ordinary files on disk. Other useful
`ps` options include `-e` (all processes), `-u USER` (processes for a user),
and `-t TTY` (processes associated with a terminal).

The shell's `$$` variable contains the current shell's PID. `lsof` can list
open files and the processes using them, when installed.

## Starting commands and controlling jobs

Shell commands can be built-ins, such as `cd`, which changes the shell's own
working directory, or external programs such as `ls`, which run as processes.
Commands can run in the foreground or in the background. Appending `&` starts
a command in the background:

```sh
long-running-command &
jobs
```

In an interactive shell, `Ctrl+Z` suspends the foreground job. Use `bg` to
continue a suspended job in the background, `fg` to bring it to the
foreground, and `jobs` to list jobs known to the current shell. Job numbers
are shell-specific; they are not process IDs.

`nohup` can make a command ignore the terminal's hangup signal, but it is not
a general-purpose service manager. For long-running system services, use the
service manager rather than shell job control.

## Process states and signals

A process may be running, ready to run, sleeping while it waits for an event,
stopped, or terminated. The exact state codes shown by tools such as `ps`
depend on the tool and kernel version. A process that has exited but has not
yet been collected by its parent can temporarily appear as a **zombie**; it
has finished executing and does not continue to consume CPU.

Signals provide a way to notify a process of events or request an action.
For example, `SIGTERM` asks a process to terminate cleanly, while `SIGKILL`
forces termination and cannot be caught or ignored by the target:

```sh
kill -TERM 1234
kill -KILL 1234
```

Prefer `SIGTERM` first so an application can save state and release resources.
Use `SIGKILL` only when a process does not respond or cannot be stopped
otherwise. Commands such as `pkill` can target processes by name; check what
they will match before signalling them.

## Scheduling and priorities

The Linux kernel scheduler chooses which runnable thread gets CPU time. It
accounts for multiple CPUs, priorities, and scheduling policies. Ordinary
applications typically use the normal time-sharing policy; specialized
real-time policies are available for workloads with strict timing needs and
must be configured carefully.

The `nice` value influences the relative scheduling priority of normal
processes. It is not a fixed CPU allocation or a guarantee of response time.
Use `nice` to start a command with an adjusted value, or `renice` to change a
running process when permitted:

```sh
nice -n 10 command
renice 10 -p 1234
```

Higher nice values mean lower scheduling priority. Changing priority does
not make a program use fewer resources by itself; resource controls such as
cgroups may be more appropriate for service management.

## Services and resource groups

On systems using systemd, services are supervised as **units**. Administrators
can inspect and manage a service with `systemctl`, while `journalctl` can
show its logs. See [Administration and updates](administration.md) for common
service-management commands.

**Control groups (cgroups)** organize processes into hierarchies and can
account for or constrain resources such as CPU, memory, and I/O. Service
managers and container runtimes use cgroups to manage groups of related
processes. The exact controls available depend on the kernel, cgroup version,
and system configuration.

Processes and threads are the basic units behind applications, services, and
many resource-management features. Their isolation and resource use also
depend on memory management, permissions, and kernel configuration.
