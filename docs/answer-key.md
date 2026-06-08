# Lab 07 Answer Key

## Expected Verdict

Suspicious Activity

## Expected Severity

Medium

## Main Host

`192.168.202.138`

## Main Evidence

- `4,762` NXDOMAIN events
- `2,272` unique failed queries
- `3,345` failed PTR requests
- `2,050` unique failed PTR queries
- Burst-like failed DNS behavior, including a large spike around `2012-03-17 16:30 UTC`

## Primary MITRE Mapping

- `T1018` - Remote System Discovery

## Analyst Note

DNS logs alone do not identify the process or user responsible for the activity. The correct report should avoid claiming confirmed compromise. The recommended next step is correlation with endpoint, firewall, DHCP, and asset inventory data.
