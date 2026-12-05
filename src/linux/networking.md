# Networking

Linux networking is implemented by the kernel and configured by
distribution-specific userspace tools and services. The kernel provides
network interfaces, routing, firewall hooks, and common protocol
implementations; applications use sockets to communicate over local or remote
networks.

## On this page

<!-- toc -->

## Interfaces and addresses

A network interface can represent a physical adapter, a wireless connection,
a virtual Ethernet device, a loopback interface, or another link. Interface
names vary; common examples include `lo`, `enp…`, and `wlp…`.

The `ip` command from iproute2 displays and manages interfaces, addresses,
and routes:

```sh
ip link
ip address
ip route
```

`ip addr` is a commonly used abbreviation for `ip address`. `ip route show`
displays the routing table; it shows routes, not simply the address of the
router. For a quick reachability check, `ping -c 4 example.com` sends four
ICMP echo requests, though some networks block or deprioritize them.

Most users should configure network connections through their desktop's
network settings or the network service selected by their distribution.
Common managers include NetworkManager and `systemd-networkd`; they have
different configuration models. Avoid configuring the same interface
independently through multiple managers.

## Name resolution and connections

The **Domain Name System (DNS)** translates names into network records.
Applications usually use the system's name-service configuration rather
than contacting a DNS server directly. Depending on the distribution,
resolution may involve `systemd-resolved`, NetworkManager, or another
resolver. Inspect the active configuration before changing resolver files,
which may be generated or managed automatically.

`ss` displays socket and connection information:

```sh
ss -tuln
ss -tp
```

The first command lists listening TCP and UDP sockets; the second shows
TCP connections and, when permitted, associated processes. Network
troubleshooting may also use `ping`, `tracepath`, `getent hosts NAME`, and
`curl`, when installed and appropriate for the network.

`netstat` is an older tool that may be provided by the `net-tools` package;
on many current systems, `ss` and `ip` are the preferred utilities.
`tracepath` can help inspect a route to a destination, though firewalls and
network policy can limit the results.

For DNS-specific questions, `dig NAME` queries DNS when the `dnsutils` or
equivalent package is installed. `dig -4 NAME` and `dig -6 NAME` constrain
the transport address family; `dig NAME @SERVER` queries a chosen server.
The configured resolver can be system-managed, so `/etc/resolv.conf` may be
a generated file or symlink rather than the authoritative configuration.

## Firewalls

Linux firewalling is provided by kernel networking facilities and configured
through userspace tools. `nftables` is the modern packet-filtering framework;
distributions and administrators may manage it directly or through front ends
such as firewalld or UFW. These tools can interact, so use the firewall
manager recommended by your distribution instead of mixing rules from
multiple sources.

Firewall rules should allow only the traffic required for the system's role.
Before changing rules on a remote machine, ensure the management connection
will remain permitted so you do not lock yourself out. Verify the active
firewall configuration with the tool that owns it.

## Network namespaces and containers

Linux **network namespaces** provide separate views of network interfaces,
routes, and related networking state. Containers and other isolated
workloads can use them to have distinct network configurations while sharing
the host kernel. Virtual Ethernet pairs, bridges, and routing can connect
these namespaces to each other or to external networks.

Namespace isolation is not a complete security boundary by itself. Network
access also depends on capabilities, firewall policy, routing, and the
container runtime's configuration.

## HTTP clients

`curl` and `wget` can retrieve resources from network services. `curl` prints
a response body by default; `-I` requests headers, `-L` follows redirects,
and `-o FILE` writes output to a named file. `wget -O FILE URL` saves a
download under a chosen name.

Before executing a downloaded file, verify it using the publisher's
instructions. A successful download or HTTPS connection alone does not
establish that a file is safe to run.

`curl` can also submit data to web services, but only do this when you
understand what the request sends and have permission to use the service.
Never put passwords, API keys, or other secrets directly in command-line
arguments, where they may be recorded in shell history or visible to other
local processes.
