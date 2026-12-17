---
id: bernstein2015sphincs
title: "SPHINCS: Practical Stateless Hash-Based Signatures"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [bernstein2015sphincs]
relations:
  - { rel: cites, target: concepts/s2755-saturation-bounds.md }
  - { rel: cites, target: concepts/harvard-kgvm-sgvm-architecture.md }
---

# SPHINCS: Practical Stateless Hash-Based Signatures

> **Navigation:** [Home](../README.md) · [Bibliography JSON](../data/bibliography.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Authors:** Daniel J. Bernstein, Daira Hopwood, Andreas Hülsing, Tanja Lange, Ruben Niederhagen, Louiza Papachristodoulou, Michael Schneider, Peter Schwabe, Zooko Wilcox-O'Hearn (2015)
- **Venue:** Advances in Cryptology - EUROCRYPT 2015, LNCS vol. 9056, pp. 368-397
- **EPRINT:** `2014/795`
- **Transfer Status in `shrincspl-us`:** `foundational`
- **Pinned Locator:** `Section 3-5` -- Stateless hypertree + few-time signature (HORST) paradigm.

## Applicability & Caveats for `eigenlabs/shrincspl-us/full`

Established the stateless hypertree plus few-time signature (HORST) blueprint that removed state-management hazards. Every shrincspl-us design inherits this stateless hypertree-over-FTS architecture while shrinking signatures from ~41 KB down to 2,755 B.

**Limitations:** Contract constraints (S=2,754/2,755, C<=200*S, <2^36 signing cycles, 4B/word RV64IM, statelessness) determine applicability; status is `foundational`.
