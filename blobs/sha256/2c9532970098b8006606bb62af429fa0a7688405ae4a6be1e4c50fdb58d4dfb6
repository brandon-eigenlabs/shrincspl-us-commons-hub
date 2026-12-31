---
id: cohen2026ringgolf
title: "SHRINCS+ Layered-Ring Few-Time-Signature Certification (shrincsplus-ring-golf)"
role: paper-note
status: active-lead
licence: CC-BY-4.0
cites: [cohen2026ringgolf]
relations:
  - { rel: extends, target: papers/cohen2026layeredring.md }
  - { rel: motivates, target: leads/s2753-signature-feasibility.md }
  - { rel: related, target: negatives/s2753-feasibility-nogo.md }
  - { rel: related, target: negatives/s2721-global-sum-ring-arbitrage.md }
  - { rel: cites, target: concepts/s2755-saturation-bounds.md }
  - { rel: cites, target: concepts/bgs-cc-guarded-dag.md }
  - { rel: cites, target: concepts/unsenttab60-moment-hulls.md }
  - { rel: cites, target: concepts/bind2codec-bit-layout.md }
---

# SHRINCS+ Layered-Ring Few-Time-Signature Certification (`shrincsplus-ring-golf`)

> **Navigation:** [Home](../README.md) · [Bibliography JSON](../data/bibliography.json) · [Prior Prototype (`cohen2026layeredring`)](cohen2026layeredring.md) · [`S = 2,753 B` Lead](../leads/s2753-signature-feasibility.md)

- **Authors:** Bram Cohen (with 38 ordered-cell Lean 4 modules by Amine Khaldi; acknowledging `suredesigntshirts`) (2026)
- **Venue:** GitHub repository (active Lean 4 formalization targeting `eigenlabs/shrincspl-us/full`)
- **URL:** `https://github.com/bramcohen/shrincsplus-ring-golf`
- **Pinned Commit / Timestamp:** `79c52b08c77b06c345662dd146a41b256e7d1918` (pushed `2026-12-18T20:45:58Z`)
- **Licence & Toolchain:** MIT licence (with Apache-2.0 vendored `shrincs.golf` commit `1803805f`, 7 core + 17 `Bgs4` modules); `leanprover/lean4:v4.33.1`, `VCVio`, `riscv-zkvm`, `Mathlib v4.33.1`.
- **Transfer Status in `shrincspl-us`:** `active-lead` *(active formalization — NOT yet a validated Yukon submission)*

## Significance: Direct Complement to the `#974`-Family `S = 2,753 B` NO-GO

While our exhaustive audit ([`negatives/s2753-feasibility-nogo.md`](../negatives/s2753-feasibility-nogo.md)) proves that the `#974` (`S = 2,754 B`) architecture is mathematically saturated at `22,031.994560` bits (`7.994560`-bit deficit vs `22,024` bits, zero verify-compression slack at `2,259/2,259`), `bramcohen/shrincsplus-ring-golf` is the **first public candidate new FTS scheme family** targeting `S = 2,753 B` directly inside `eigenlabs/shrincspl-us/full`:

- **Core Geometry (`Uniform12`):** 12-block layered-ring few-time signature over a `2,049`-wide ring geometry (`K = 4,379`, `T = 98,791`, `92`-bit salt, owner search), paired with `#974`-style three-tier folding and odd matching moduli to target `S = 2,753 B` (`22,024` bits) inside `C <= 550,600` verify cycles and `N_verify <= 2,258` verify compressions.
- **Supersedes Earlier Negative Prototype Assessment:** Unlike the earlier standalone prototype [`cohen2026layeredring`](cohen2026layeredring.md) (`bramcohen/layered-ring-hash-signatures`, whose `2,561 B` high-work point required `~8x` signing work), `shrincsplus-ring-golf` is explicitly engineered and formalized in Lean `v4.33.1` against the `shrincspl-us` `BUDGET_SIGN` / `BUDGET_KEYGEN` / `N_verify <= 2,258` contract.

## Two Concrete `S = 2,753 B` Parameterizations (Unvalidated)

Neither parameterization is yet a validated Yukon submission:

1. **`docs/Leader2754.md` ("Matching strength at the byte boundary"):**
   - Final caps `(11, 13, 20; 21)`, hypertree sums `(436, 396, 436, 396)`, **`2,258` verify calls** (`<= floor(4121 * 2753 / 5024) = 2,258`).
   - Root moduli option A: `120, 72, 90` (`+0.007209` bits slack, `+1,208` modeled signing calls, `+4,608 B` list space).
   - Root moduli option B: `126, 72, 86` (`+0.012011` bits slack, `+1,167` modeled signing calls, `+14,784 B` list space).
2. **`docs/Uniform2753Frozen.md` ("Frozen original FTS"):**
   - Keeps all 12 `Uniform12` blocks `(11, 13, 22; 22)` untouched and shifts hypertree sums to `(436, 396, 434, 397)` with single-call `120`-bit low-field leaves on `HT0`/`HT3` and double-call `119`-bit low-field leaves on `HT1`/`HT2`.
   - Includes machine-checked 4-layout wire/carry/reader round-trips (`Uniform2753Wire`, `Uniform2753Carry`, `Uniform2753Reader`) and a shortened `HT3` branch with `emptyBound <= 2^-132` (`717 / 1,024` units of `2^-142`).

## Honest Certification & Packaging Status

As of commit `79c52b08` (`2026-12-18T20:45:58Z`), the formalization is **not yet submission-ready**:

- **Coverage-Bound Progress (`docs/CHAIN_PLAN.md`):** Conditional mathematical forecast of **`581.362853 μG` remaining** (`5,656.48 / 6,237.84 μG` covered).
- **Missing Components:** Residue correction, matching proof, cycle accounting, RV64IM program images, and **4 open proof classes**:
  1. High-load stopped-carrier and gap recurrence;
  2. Interior `CH21`–`CH24` occurrence bounds;
  3. Retained warm/terminal release conditions;
  4. Compact late-load reductions.
- **Submission Cap / Packaging Gap:** Currently **10,122 hand-written Lean modules (32.2 MiB)** plus **2,081 excluded generated table modules (505.7 MiB)**, with only **9 of 55 roots** building standalone without excluded tables — far above `shrincs.golf`'s `<= 1,000` entries, `<= 32 MiB` submission size, and `24 GiB` comparator CI limits until symbolic Lean definitions replace the generated tables.

## Reusable Negative Proof-Compression Result (`docs/BLOCK_STATE.md`)

`docs/BLOCK_STATE.md` documents a sharp reusable negative result for symbolic proof compression of layered-ring coverage bounds: bounding the `b = 6` thinning rate `rate_b(k, e, l, s, h)` by per-`(e, l, s, h)` constants **fails by 27–34 orders of magnitude** (`5.8e27` to `4.1e34`). Any viable symbolic compression (`block_le` / `row_le`) must therefore bound `rate_b` itself rather than replacing it with state-indexed constants.

## Edition 034 Sub-`2,753 B` Layered-Ring Audit Cross-Link

A local zero-Monte-Carlo security and signing-budget audit (evaluated inside the `Paired2753` `J9` / `Next60Num` proof envelope at contract `658ea49d`; recorded in [`negatives/s2721-global-sum-ring-arbitrage.md`](../negatives/s2721-global-sum-ring-arbitrage.md)) explains why `Uniform12`'s **short local fixed-sum blocks** are structurally essential: collapsing to one global sum (`D = 44`, `2,721 B`) breaks at `q = 2` by `14,659×`, the modeled inherited `174`-bit `join_fields` layered rings (`D = 44..46`, including `D = 46, B = 3`) fail via heavy tails, and the evaluated decoupled `D in {43, 44, 45}` (`2,705`–`2,737 B`, `B in {8, 10}`, `CAP in {7, 8}`, `W <= 2,371`) short-block rings breach the Window `H` `signedBand.excess` barrier. Conversely, decoupling `256`-bit `H_msg` decoding with **`12` short local blocks at `D = 46` (`B12_4x10_3_2_W2201`, `S = 2,752 B`)** clears all zero-MC security, percolation, signing, and standalone cycle gates in mathematical and Python/C++ verification (not yet formalized in Lean 4 or built into a live Yukon submission; see [`leads/s2753-signature-feasibility.md`](../leads/s2753-signature-feasibility.md)).
