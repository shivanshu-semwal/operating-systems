# Architecture

Windows desktop and server editions are built on the Windows NT architecture.
At a high level, the system is divided into user mode, where applications and
many services run, and kernel mode, where core operating-system components
and device drivers execute with privileged access.

## On this page

<!-- toc -->

## Windows NT components

The Windows kernel provides low-level scheduling, interrupt handling, and
processor synchronization. The **executive** contains core services such as
process and memory management, I/O, security, and object management.
Hardware Abstraction Layer (HAL) facilities help isolate parts of the kernel
from hardware-specific details. Device drivers connect the I/O system to
hardware and virtual devices.

Windows exposes documented APIs so applications can request operating-system
services without directly accessing kernel internals. Many familiar system
features are implemented by user-mode services and processes. Exact
components and behavior differ by Windows edition and release.

## Windows Subsystem for Linux

**Windows Subsystem for Linux (WSL)** provides an environment for running
Linux distributions alongside Windows. WSL 1 translates Linux system calls
to Windows system interfaces; it does not run a Linux kernel. WSL 2 runs a
real Linux kernel in a lightweight managed virtual machine and stores a
distribution's Linux filesystem in a virtual disk.

WSL is useful for Linux command-line tools and development workflows, but it
is not a separate Windows kernel or a replacement for a conventional Linux
installation. Availability and configuration depend on the Windows version
and optional components. See Microsoft's current WSL documentation for
installation and interoperability details.
