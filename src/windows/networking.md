# Networking

Windows networking combines kernel networking components with services and
user-facing configuration tools. Network adapters can be physical,
wireless, virtual, or loopback interfaces. Windows configures IP addressing,
routes, DNS, and firewall policy through Settings, administrative tools, and
PowerShell.

## On this page

<!-- toc -->

## Inspecting connections

PowerShell's networking cmdlets can inspect adapters, IP addresses, routes,
and DNS settings:

```powershell
Get-NetAdapter
Get-NetIPConfiguration
Get-NetRoute
Get-DnsClientServerAddress
```

`ipconfig /all` is a built-in command-line summary of adapter configuration.
`ping HOST` can test basic reachability, but firewalls or network policy may
block ICMP even when other services are reachable.

## Name resolution and sockets

DNS translates domain names into records used to locate services. Windows
clients usually use the configured DNS client and network settings; do not
assume a manually edited hosts file or DNS server is the sole source of
name resolution.

`Get-NetTCPConnection` lists TCP connections, while `Test-NetConnection`
can test connectivity to a host and, optionally, a TCP port:

```powershell
Get-NetTCPConnection
Test-NetConnection example.com -Port 443
```

These commands report a point-in-time view. Access to process details and
network settings may require elevated privileges.

## Firewall and network profiles

Microsoft Defender Firewall applies rules to network traffic. Windows
commonly classifies connections as Domain, Private, or Public; the active
profile affects which rules apply. Public networks should generally use
restrictive inbound rules.

Use Windows Security or the documented firewall management tools to inspect
and change rules. Avoid disabling the firewall as a troubleshooting shortcut.
On managed systems, organizational policy may control settings.

## Sharing and troubleshooting

File and printer sharing can expose services to other devices on a network.
Enable only the sharing features needed, use appropriate account
permissions, and check the active network profile.

For troubleshooting, inspect adapter state, address configuration, routes,
DNS, firewall policy, and the target service in sequence. A successful
network connection does not establish that a downloaded file or remote
service is trustworthy.
