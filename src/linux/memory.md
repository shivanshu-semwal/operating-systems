# Memory management

Linux manages physical memory and gives each process a **virtual address
space**. Virtual memory lets programs use addresses that are independent of
where data resides in physical RAM. The processor's memory-management unit
(MMU), configured by the kernel, translates virtual addresses and enforces
access permissions.

## On this page

<!-- toc -->

## Virtual memory and pages

The kernel and hardware manage memory in units called **pages**. A process
cannot normally read or write another process's private memory. Shared memory
is possible when it is explicitly established, for example through shared
libraries or inter-process communication mechanisms.

Linux uses demand paging: some memory is mapped or brought into RAM only when
it is needed. When physical memory is under pressure, the kernel can reclaim
memory that can be recreated, such as clean file-backed pages. The **page
cache** keeps recently accessed file data in memory to make later reads
faster; cached memory can generally be reclaimed when applications need it.

Memory reported as “used” includes caches and other reclaimable uses, so it
does not alone indicate that the system is running out of memory. Inspect
several indicators together:

```sh
free -h
cat /proc/meminfo
vmstat 1
```

`free` summarizes memory and swap; `/proc/meminfo` exposes kernel memory
counters; `vmstat` provides a repeating system-wide view. Tools differ in
their labels and accounting, so consult their documentation when interpreting
a particular field. For a human-readable display, `free -h` uses powers of
1024; `free -h --si` uses powers of 1000. To refresh the display every five
seconds, use `free -h -s 5`.

## Allocation and swapping

Programs request memory through libraries and system calls. The kernel
maintains mappings and supplies physical pages as needed. Allocations can
fail, and an application should handle that possibility rather than assuming
memory is unlimited.

**Swap** is disk-backed space that can hold some memory pages when RAM is
under pressure. Swap may be a partition or a file. It can help the system
manage memory pressure, but accessing swapped-out pages is much slower than
accessing RAM. Swap is not a replacement for sufficient physical memory, and
its use and configuration vary by distribution and workload.

Inspect swap devices and files with:

```sh
swapon --show
```

The kernel's memory-reclaim behavior depends on workload, available RAM,
swap configuration, and tuning. Changing virtual-memory settings without
understanding their effects can make responsiveness or stability worse.

## Memory pressure and the OOM killer

If the kernel cannot reclaim enough memory to satisfy allocations, the system
may experience severe memory pressure. In some situations the kernel invokes
the **out-of-memory (OOM) killer** to terminate a process and recover
resources. The selected process is not necessarily the one using the most
memory; kernel policy and process adjustments can affect the decision.

On systemd systems, resource pressure and service memory usage may be
observable through service status, logs, and cgroup statistics. A process or
service can also be given a memory limit through cgroup-based controls.
These limits can help prevent one workload from exhausting all available
memory, but a limit set too low can cause application failures.

## Memory accounting and containers

Linux memory is shared among processes, the kernel, caches, and devices.
Different tools may report a process's resident set, virtual size, or
proportional share of shared pages; these figures answer different questions.
For a process, `ps` can show common memory fields:

```sh
ps -o pid,rss,vsz,comm -p 1234
```

`RSS` is resident memory attributed to the process, while `VSZ` is its
virtual address-space size; neither should be treated as an exact measure of
unique physical memory consumed.

Containers do not have a separate kernel by default. They use the host Linux
kernel while namespaces provide views of selected resources and cgroups
account for or limit resource use. Container memory behavior therefore
depends on host memory, cgroup configuration, and the container runtime.
