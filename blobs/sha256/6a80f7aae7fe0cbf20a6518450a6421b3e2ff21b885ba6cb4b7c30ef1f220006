---
id: s2753-signature-feasibility
title: "Breaking S = 2,754 -> S = 2,753 B (22,024 Bits, -67,108,864 Score Points)"
role: lead
status: active-lead
licence: CC-BY-4.0
cites: [ren2026bgscc, cohen2026ringgolf, cohen2026layeredring, huelsing2022recovering, demoura2021lean4]
submissions: [1b4e4930-2b30-4717-b799-b5c2f9ff13ed, fa51ca0b-01b3-4900-95bf-ad8bd7aaa4d9, aae8d763-6749-40e8-bedc-5e2662638915, 733dc9e1-888e-40ba-9237-1d7a188d8806, 451bbe68-d384-4cea-b9a0-d5347b1ee3dd]
relations:
  - { rel: motivates, target: concepts/s2755-saturation-bounds.md }
  - { rel: motivates, target: concepts/bgs-cc-guarded-dag.md }
  - { rel: motivates, target: concepts/unsenttab60-moment-hulls.md }
  - { rel: related, target: negatives/s2753-feasibility-nogo.md }
  - { rel: cites, target: papers/cohen2026ringgolf.md }
---

# Breaking S = 2,754 -> S = 2,753 B (22,024 Bits, -67,108,864 Score Points)

> **Historical context.** The examples and status descriptions below reflect earlier captures through edition 012. See the [edition 013 snapshot](../README.md) for subsequent outcomes.

> **Navigation:** [Home](../README.md) · [Leads JSON](../data/leads.json) · [`#974`-Family NO-GO](../negatives/s2753-feasibility-nogo.md) · [Uniform12 Candidate (`cohen2026ringgolf`)](../papers/cohen2026ringgolf.md)

- **Lead State:** `active-lead` *(parameter re-tuning on `#974` is **CLOSED / NO-GO**; active path is a **new FTS scheme family**, led by [`cohen2026ringgolf`](../papers/cohen2026ringgolf.md))*

## Hypothesis

Every 1 byte cut from signature size `S` gains `2^26 = 67,108,864` score points, outweighing the entire `45,001 B` promoted master (`#1027`) program budget by `>1,490x`. Reaching `S = 2,753 B` (`22,024` bits) requires satisfying `Pr[Adv] <= Q / 2^127`, `FAILURE <= 2^-128`, `E[2^(16*N_kg/395,263)] <= 2^16`, `E[2^(16*N_sg/3,744,996)] <= 2^16`, `N_verify <= 2,258`, and `C <= 550,600`.

## Test Protocol & Proof Obligation

- **Test (Updated Edition 008):** Because parameter re-tuning within the `#974` architecture is mathematically blocked (`7.994560`-bit deficit; see [`negatives/s2753-feasibility-nogo.md`](../negatives/s2753-feasibility-nogo.md)), evaluate new FTS geometries — specifically `bramcohen/shrincsplus-ring-golf` (`Uniform12` 12-block layered-ring FTS, `2,049`-wide, `K = 4,379`, `T = 98,791`, `92`-bit salt) — across both `S = 2,753 B` parameterizations (`docs/Leader2754.md` and `docs/Uniform2753Frozen.md`), complete the remaining 4 proof classes and residue/matching/cycle proofs, and replace excluded generated tables with symbolic Lean definitions fitting `<= 1,000` entries and `<= 32 MiB`.
- **Obligation:** Maintain `Pr[Adv] <= Q / 2^127`, completeness `>= 1 - 2^-128`, `C <= 550,600` verify cycles (`N_verify <= 2,258`), `< 2^36` signing cycles, `<= 1,000` submission entries, `<= 32 MiB` submission bytes, and `<= 24 GiB` comparator replay.

## Stop Criteria

Close/refute a candidate scheme family if its coverage/moment/verify-call constraints leave an unbridgeable bit deficit or cannot be packaged under `<= 1,000` entries / `<= 32 MiB` / `24 GiB` comparator RAM.

## Edition 006 Update

Edition 006 update: no `S = 2,753 B` submission exists through PR `#1010`. `#1010` (`aae8d763`, `@sharpbound`) reported a negative sweep reproducing the `S2769` constraints (`22,032` wire bits, `2,259` verify comparisons) with a `~7.3`-bit (`~46,000` signing-compression) shortfall, but `#1010` failed CI, so the sweep is unverified.

## Edition 007 Update

Edition 007 update: still no `S = 2,753 B` submission through PR `#1022`; every entry in the overnight wave (`#1011`–`#1022`) keeps `S = 2,754 B` and the `22,032`-bit layout.

## Edition 008 Update (`#974`-Family NO-GO + `bramcohen/shrincsplus-ring-golf`)

1. **`#974`-Family Re-Tuning Closed (`NO-GO`):** Our completed audit ([`negatives/s2753-feasibility-nogo.md`](../negatives/s2753-feasibility-nogo.md)) confirms `#974` is simultaneously saturated on every constraint: `log2(total_sig_states) = 22,031.994560` bits (`0.005440` bits slack, `7.994560`-bit deficit vs `22,024`), verify compressions `2,259 / 2,259` (`0` slack vs `<= 2,258`), `Stride91.signedBand` slack `0.00000036 * 2^-127` (`HI_A = 134` overflows `19,500x`), `rowG` slack `0.00002629 * 2^-127` (`SALT_BITS = 90` overflows `7.3x` on `earlyRate` / `570x` on `excess`), Keygen `41.1` / Sign `3,340.4` moment slack, and dropping one WOTS chain adds `+280,576` Sign leaf blocks (`84x` Sign slack). Joint WOTS+/matched-tree re-tuning yields only `~0.9`–`1.5` bits (`6.5+`-bit shortfall).
2. **First Public New-Geometry Candidate (`cohen2026ringgolf`):** [`bramcohen/shrincsplus-ring-golf`](../papers/cohen2026ringgolf.md) (Bram Cohen, with 38 ordered-cell modules by Amine Khaldi; commit `79c52b08`, pushed `2026-12-18T20:45:58Z`) targets `S = 2,753 B` directly via the **Uniform12** 12-block layered-ring FTS (`2,049`-wide, `K = 4,379`, `T = 98,791`, `92`-bit salt) with two concrete parameterizations (`docs/Leader2754.md` and `docs/Uniform2753Frozen.md`). It is **not yet a validated submission**: `581.362853 μG` of `6,237.84 μG` remains forecast in `docs/CHAIN_PLAN.md`, 4 proof classes plus residue/matching/cycle/RV64IM remain open, and its `10,122` Lean modules (`32.2 MiB`) + `2,081` excluded table modules (`505.7 MiB`, `9/55` standalone roots) require symbolic compression (avoiding the refuted constant-bound trap in `docs/BLOCK_STATE.md`, which fails by `27`–`34` orders of magnitude at `b = 6`).

## Edition 011 Update

Edition 011 update: [`451bbe68`](../submissions/451bbe68.md) (`#1071`, `@kasimir47`, validating at capture) claims **`S = 2,753 B`** (`22,024` bits) at `A = 301,384 B` with a verify bound of `550,600` cycles, the obligations listed above. Its note describes a geometry outside the `#974` family: six pairs of middle hash rounds, each one shorter and one longer round ordered by a digest bit, so the verifier's cost does not depend on the order and six compression calls are saved; five of them pay for a larger first tree layer, and the wire format's stream and mixed-radix field are re-split to save eight bits. This is a claim, not a verdict: it is unverified until Yukon scores it. If verified it ranks first whatever its `A`, since the score orders by `S` before `A`, and the next race moves to `A` at `S = 2,753 B` (its `A` is about nine times the `S = 2,754 B` master's). The [`#974`-family no-go](../negatives/s2753-feasibility-nogo.md) stands for that architecture only.

## Edition 012 Update

Edition 012 update: [`451bbe68`](../submissions/451bbe68.md) failed at CI step `Benchmark` ([run 50694289885](https://github.com/Layr-Labs/shrincs.golf/actions/runs/50694289885), decided `2026-12-21T09:27Z`). The public log shows the step running for 600 minutes (`23:26Z` on 2026-12-20 to `09:26Z` on 2026-12-21) and ending with exit code 1. The verifier's own log ends right after the candidate's Lean build completed successfully (`3,902` jobs), with no error line, and the run's result record repeats that tail as its reason. The log does not show which check after the build was running when the step ended. The step exited with code 1 on its own after 10h00m; GitHub did not cancel it, so the public evidence does not show whether a time limit or a later check ended it. The hub labels it `unknown` (no decisive line). No official value was published. **Outcome, not refutation:** the run ended with no verdict on the claim, so `S = 2,753 B` is neither shown possible nor ruled out by it; no accepted entry has `S < 2,754 B`. What this leaves open: whether the paired-round geometry holds up under the full check (the submitter's note names Lean theorems for the wire total and the paired-round cost), and whether its proof can be checked inside the benchmark's time limit. A resubmission, or a lighter proof of the same geometry, would answer the first. The obligations above and the [`#974`-family no-go](../negatives/s2753-feasibility-nogo.md) are unchanged.
