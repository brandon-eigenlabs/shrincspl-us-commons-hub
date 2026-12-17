---
id: warren2012hackers
title: "Hacker's Delight (2nd Edition)"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [warren2012hackers]
relations:
  - { rel: cites, target: concepts/rv64im-superoptimization-catalog.md }
---

# Hacker's Delight (2nd Edition)

> **Navigation:** [Home](../README.md) · [Bibliography JSON](../data/bibliography.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Authors:** Henry S. Warren, Jr. (2012)
- **Venue:** Addison-Wesley Professional (ISBN:978-0-321-84268-8)
- **Reference:** `Addison-Wesley Professional (ISBN:978-0-321-84268-8)`
- **Transfer Status in `shrincspl-us`:** `deployed`
- **Pinned Locator:** `Chapters 2, 10` -- Branchless masks, carry propagation, and division tricks deployed in mulmod/bgs_climb.

## Applicability & Caveats for `eigenlabs/shrincspl-us/full`

Definitive compendium of bit-level identities and branchless arithmetic idioms. Deployed throughout shrincspl-us RV64IM superoptimizations: mod-64 negation shift masks (sub t4, zero, k; sll; srl), sign-bit 2-bit dispatch (slli 62; blt), algebraic mod-5 fold (4 = -1 mod 5 in CODE_vf_join_top), and branchless carry folding.

**Limitations:** Contract constraints (S=2,754/2,755, C<=200*S, <2^36 signing cycles, 4B/word RV64IM, statelessness) determine applicability; status is `deployed`.
