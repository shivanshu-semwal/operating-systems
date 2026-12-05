# Memory management

Windows gives each process a **virtual address space** and maps portions of
that space to physical memory as needed. Hardware memory-management
facilities enforce access boundaries, while the Windows memory manager
handles mappings, paging, and coordination with the system cache.

## On this page

<!-- toc -->

## Virtual memory and working sets

Applications use virtual addresses rather than directly selecting physical
RAM locations. A process's **working set** is the set of its pages currently
resident in physical memory. Working-set size is not the same as the
process's total virtual address space or the amount of memory it has
committed.

Windows can move less-used pages to a **page file** on storage and retrieve
them later. Paging can allow workloads to continue under memory pressure,
but storage is much slower than RAM. A page file is not a substitute for
sufficient physical memory.

## Commit and system pressure

Committed memory represents memory for which Windows has promised backing
from physical memory or the page file. The system's commit limit is related
to available RAM and configured page files. Applications can fail
allocations when resources are exhausted.

Task Manager's Performance tab and Resource Monitor provide summaries of
memory use. PowerShell can show basic physical-memory information:

```powershell
Get-CimInstance Win32_OperatingSystem |
    Select-Object TotalVisibleMemorySize, FreePhysicalMemory
```

Values returned by WMI/CIM are reported in kilobytes for these properties.
Task Manager, Resource Monitor, and Performance Monitor offer additional
counters; compare the specific metric rather than relying on one headline
number.

## Memory-mapped files and caching

Windows can map files into a process's virtual address space, allowing
software to access file data through memory operations. The system also
caches file data to improve performance. Cached memory can often be reused
when applications need it, so a high cache figure alone does not mean that
memory is unavailable.

Containers, virtual machines, and security features can change how memory is
accounted for or constrained. Actual behavior depends on the Windows
edition, configuration, workload, and installed hardware.
