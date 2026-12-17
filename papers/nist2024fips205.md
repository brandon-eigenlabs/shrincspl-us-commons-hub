---
id: nist2024fips205
title: "Stateless Hash-Based Digital Signature Standard (SLH-DSA)"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [nist2024fips205]
relations:
  - { rel: cites, target: concepts/s2755-saturation-bounds.md }
  - { rel: cites, target: concepts/harvard-kgvm-sgvm-architecture.md }
---

# Stateless Hash-Based Digital Signature Standard (SLH-DSA)

> **Navigation:** [Home](../README.md) · [Bibliography JSON](../data/bibliography.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Authors:** National Institute of Standards and Technology (NIST) (2024)
- **Venue:** Federal Information Processing Standards Publication 205 (FIPS PUB 205)
- **DOI:** `10.6028/NIST.FIPS.205`
- **Transfer Status in `shrincspl-us`:** `foundational`
- **Pinned Locator:** `FIPS 205 S4-9` -- Stateless Hash-Based Digital Signature Standard (SLH-DSA reference baseline).

## Applicability & Caveats for `eigenlabs/shrincspl-us/full`

NIST post-quantum standard for stateless hash-based signatures (SLH-DSA-128s: 7,856 B at 2^64 lifetime). Provides the reference standard against which the shrincspl-us 2^40-lifetime benchmark (baseline 5,776 B -> frontier 2,755 B) measures compression progress.

**Limitations:** Contract constraints (S=2,754/2,755, C<=200*S, <2^36 signing cycles, 4B/word RV64IM, statelessness) determine applicability; status is `foundational`.
