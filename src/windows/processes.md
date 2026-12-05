# Processes and scheduling

A **process** is a running program with its own virtual address space,
security context, handles, and other operating-system resources. A process
can contain multiple **threads**, which share process resources while
maintaining separate execution state. The Windows kernel schedules runnable
threads across available processors.

## On this page

<!-- toc -->

## Viewing processes

Task Manager provides a graphical overview of applications, background
processes, services, and resource use. PowerShell can also query processes:

```powershell
Get-Process
Get-Process -Id 1234
```

Replace `1234` with a process ID. Process names and resource figures can
change while the system is running; elevated access may be required to
inspect some processes.

## Scheduling and priorities

Windows schedules threads according to priority, availability of processor
time, and system policy. Most applications use the normal priority class.
Changing priority affects scheduling behavior but does not limit how much
CPU time a program can use or make a program safe. Avoid changing priorities
without a specific troubleshooting need.

## Services and background work

Windows services are background components managed by the Service Control
Manager. Services can start automatically, on demand, or under other
configured triggers. Task Manager, the Services management console, and
PowerShell can inspect service state. Do not stop or disable a service
without understanding its role and dependencies.

Windows Job Objects let software manage groups of related processes and can
apply certain resource limits. They are used by system components and
applications; they are not the same as a shell's foreground/background
job-control feature.

## Ending a task

Task Manager can request that an application close or terminate a process.
Force-terminating a process may lose unsaved work or leave application data
in an inconsistent state. Try the application's normal close operation
first, and use elevated tools only when necessary.
