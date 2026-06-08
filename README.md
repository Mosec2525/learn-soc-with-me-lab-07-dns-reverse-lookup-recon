# Learn SOC With Me - Lab 07

## DNS Reverse Lookup Recon

This lab is a Splunk investigation challenge built from a Zeek DNS log. The analyst goal is to find suspicious DNS behavior, explain the evidence, and map the activity to MITRE ATT&CK without overclaiming from DNS logs alone.

Live lab page: https://mosec2525.github.io/learn-soc-with-me-lab-07-dns-reverse-lookup-recon/

## Scenario

A DNS log from an internal network contains a large amount of normal resolver activity mixed with failed DNS requests. Your task is to investigate the data in Splunk and decide whether one host is showing behavior consistent with reverse DNS enumeration or internal discovery.

## What You Will Practice

- Ingesting a compressed Zeek DNS log into Splunk
- Extracting Zeek DNS fields with SPL
- Baselining top DNS clients and responders
- Hunting NXDOMAIN volume and unique failed query counts
- Identifying suspicious PTR reverse lookup patterns
- Writing a careful SOC verdict with MITRE mapping

## Dataset

Download the dataset from the lab page or from:

```text
data/dns.log.gz
```

The file is a compressed Zeek/Bro DNS log intended for defensive investigation practice.

## Expected Finding

The strongest lead is `192.168.202.138`. The host generated high NXDOMAIN activity, especially failed PTR reverse DNS lookups. This supports a verdict of suspicious activity and maps primarily to `T1018 - Remote System Discovery`.

DNS data alone does not prove compromise. The correct analyst recommendation is to correlate with DHCP, asset inventory, endpoint telemetry, firewall logs, and Zeek connection logs.

## Repository Structure

```text
.
|-- index.html
|-- style.css
|-- app.js
|-- data/
|   `-- dns.log.gz
|-- detections/
|   |-- splunk/
|   |   `-- dns_reverse_lookup_recon.spl
|   `-- sigma/
|       `-- high_ptr_nxdomain_volume.yml
|-- docs/
|   `-- answer-key.md
|-- resources/
|   `-- references.md
`-- SECURITY.md
```

## MITRE ATT&CK

Primary technique:

- `T1018 - Remote System Discovery`

Supporting analysis areas:

- `T1016 - System Network Configuration Discovery`
- `T1046 - Network Service Discovery`

`T1071.004 - DNS` is useful context for DNS abuse, but this lab does not show DNS command and control or DNS tunneling.

## How To Use

1. Open the live lab page.
2. Download `dns.log.gz`.
3. Ingest it into Splunk.
4. Use the starter SPL in `detections/splunk/dns_reverse_lookup_recon.spl`.
5. Reveal hints only when stuck.
6. Reveal the final result after finishing your own investigation.

## Safety

This is a defensive lab. Do not run active scanning against real systems as part of this exercise.
