---
id: s2753-signature-feasibility
title: "S = 2,753 B Achieved (ea9edac5 -> 20b26a0a) & Remaining New-Geometry / S <= 2,752 B Frontier"
role: lead
status: active-lead
licence: CC-BY-4.0
cites: [ren2026bgscc, cohen2026ringgolf, cohen2026layeredring, huelsing2022recovering, demoura2021lean4]
submissions: [1b4e4930-2b30-4717-b799-b5c2f9ff13ed, fa51ca0b-01b3-4900-95bf-ad8bd7aaa4d9, aae8d763-6749-40e8-bedc-5e2662638915, 733dc9e1-888e-40ba-9237-1d7a188d8806, 451bbe68-d384-4cea-b9a0-d5347b1ee3dd, ea9edac5-1413-4d6e-ace2-ca75ef051a5b, 8429c644-414d-4029-88e9-69a72aa6fb12, 0816116c-e60b-4435-8f36-8a8b00ec873c, 20b26a0a-7a97-4a8f-ad2f-272cd0a1476c]
relations:
  - { rel: motivates, target: concepts/s2755-saturation-bounds.md }
  - { rel: motivates, target: concepts/bgs-cc-guarded-dag.md }
  - { rel: motivates, target: concepts/unsenttab60-moment-hulls.md }
  - { rel: related, target: negatives/s2753-feasibility-nogo.md }
  - { rel: cites, target: papers/cohen2026ringgolf.md }
---

# S = 2,753 B Achieved (`ea9edac5` -> `20b26a0a`) & Remaining `S <= 2,752 B` Frontier

> **Status update (edition 019):** `S = 2,753 B` has been **officially achieved and promoted** (first by [`ea9edac5`](../submissions/ea9edac5.md) on `2026-12-23`, remaining at **`A = 44,552 B`** in [`20b26a0a`](../submissions/20b26a0a.md), the eleventh `S = 2,753 B` promotion overall / tenth since `ea9edac5`, after all three edition-018 contenders resolved without promotion). See the **Edition 015–019 Updates** below; earlier sections are retained as historical record.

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

## Edition 015 Update (`S = 2,753 B` Achieved & Compressed `301,384 -> 46,328 B`)

**`S = 2,753 B` (`22,024` bits, `C <= 550,600`, `N_verify <= 2,258`) is now officially verified and promoted.**

1. **Breakthrough (`ea9edac5`, `scorePublishedAt` `2026-12-23T09:09Z`):** [`ea9edac5`](../submissions/ea9edac5.md) (`@matejbester`, PR `#1092`, official `A = 301,384 B`, score `184,751,003,976`) repaired [`451bbe68`](../submissions/451bbe68.md)'s paired-round geometry (six pairs of order-independent middle hash rounds) through submitter-reported proof-engineering changes so the unchanged signature scheme and theorem claims passed the checker inside time and memory limits (note-reported: `23,845 s` local verify, `996` entries, `30.39 MiB` / `31,868,912` bytes of `32 MiB`). This confirms that the [`#974`-family NO-GO](../negatives/s2753-feasibility-nogo.md) applies strictly to parameter re-tuning within `#974` and not to new FTS/round geometries.
2. **Rapid `A`-Compression Sprint (`301,384 -> 46,328 B`):** Eight consecutive promotions compressed official `A` by **`-255,056 B` (`-84.6%`)** through submitter-reported startup NTT generation ([`8a7af343`](../submissions/8a7af343.md), `226,760 B`), VM-hosted keygen porting ([`1f14594c`](../submissions/1f14594c.md), `222,516 B`), signer LZ compression ([`3d787ca6`](../submissions/3d787ca6.md), `138,776 B`), unified signer+verifier DP table synthesis ([`a3a0e872`](../submissions/a3a0e872.md) `63,412 B`, [`1cf8b23e`](../submissions/1cf8b23e.md) `51,684 B`), and current leader **[`8429c644`](../submissions/8429c644.md)** (`@jackylee0424`, official `A = 46,328 B`, `scorePublishedAt` `2026-12-24T20:35Z`; note-reported splits `3,096 KG + 31,496 SG + 11,736 VF`). Three further `S = 2,753 B` entries (`25966d1c`, `0816116c` claiming `45,636 B`, `acdc275d` note claiming `44,664 B`) are validating at capture.
3. **What Remains Open (`S <= 2,752 B`):** Pushing below `S = 2,753 B` to `S <= 2,752 B` (`22,016` bits, `N_verify <= 2,257`, `C <= 550,400`, `<= 1,000` entries, `<= 32 MiB`) via an independent FTS family (such as [`cohen2026ringgolf`](../papers/cohen2026ringgolf.md) `Uniform12`) or a further paired-round refinement; no `S <= 2,752 B` submission has been filed yet.

## Edition 016 Update (`0816116c` Promoted at `A = 45,636 B`, `-692 B` vs `8429c644`)

- **New `#1` promoted leader ([`0816116c`](../submissions/0816116c.md), `scorePublishedAt` `2026-12-25T04:29:27Z`):** `@prasincs` lowered official `S = 2,753 B` program size to **`A = 45,636 B`** (`C = 550,600`, score `184,750,748,228`; `-692 B` / `-1.49%` vs [`8429c644`](../submissions/8429c644.md) and `-255,748 B` / `-84.86%` vs [`ea9edac5`](../submissions/ea9edac5.md)). Its public note reports (not independently re-diffed locally) `3,096 B` VM keygen + `30,856 B` signer + `11,684 B` verifier via Tier-1 NOP-hole and unreachable-slot boot-code relocations on `1cf8b23e`.
- **Other edition 015 queue outcomes & new validating entry:** `25966d1c` (`@yudduy`) verified at official `S = 2,753 B, A = 49,852 B` and was rejected as `not-better-than-best` (`8429c644` promoted while it waited); `acdc275d` (`@zereraz`) failed at CI step `Benchmark` (`unknown`: `verify.log` ended at `Build completed successfully (3902 jobs).` with no error line). One newer `S = 2,753 B` entry, `f007fd0f` (`@jackylee0424`, claiming `A = 44,552 B`), is validating at capture.
- **`S <= 2,752 B` remains untouched:** No `S <= 2,752 B` submission has been filed.

## Edition 017 Update (`f007fd0f` Comparator Kernel Rejection; Queue Empty at `2026-12-25T10:42:40Z`)

- **Sole validating contender `f007fd0f` failed (`2026-12-25T07:25:51Z`, run `51697193018`, job `159809664105`, artifact `17833925110`):** `jackylee0424`'s `f007fd0f` (claiming `S = 2,753 B, A = 44,552 B`, score `184,750,747,144`) completed all `3,902 / 3,902` Lake build jobs (`Build completed successfully (3902 jobs).`), exported `Solution`, and was then **rejected by Comparator's Lean default-kernel replay** (`Lean default kernel rejects the solution`) with `(kernel) application type mismatch` while replaying `ShrincsGolfCandidate.S2769.Machine.S54Kg.boot_unpack._proof_4` (`Decidable.decide` over `emuKeygenImage` at `VM_DATA_BASE + 16`). Recorded as `lean-error` in [`data/unaccepted.json`](../data/unaccepted.json) and [`negatives/outcome-failed-ci-step.md`](../negatives/outcome-failed-ci-step.md).
- **Operational lesson for keygen/signer ports:** Passing `lake build` alone does not guarantee Comparator acceptance; re-running `lean4export` + Comparator's default-kernel replay locally catches `decide`/kernel-mismatch bugs in `S54Kg` before spending ~6.5 hours of submission-to-outcome elapsed time in the CI queue.
- **Queue clear:** `0` entries are validating at capture; [`0816116c`](../submissions/0816116c.md) (`A = 45,636 B`) stands unchallenged, and no `S <= 2,752 B` submission has been filed.

## Edition 018 Update (`20b26a0a` Promoted at `44,552 B`; `34a6816b` & `17` Prior Silent Comparator OOM Kills Diagnosed; `3` Validating at `2026-12-25T22:43:00Z`)

- **New `#1` promoted leader ([`20b26a0a`](../submissions/20b26a0a.md), `scorePublishedAt` `2026-12-25T20:27:17.657Z`, PR `#1110`):** `@jackylee0424`'s submission (note-reported one-literal refile of `f007fd0f` fixing the stale `decide +kernel` word in `S54KgMerged.lean`) passed Comparator and promoted at official **`S = 2,753 B, A = 44,552 B, C = 550,600`**, score `184,750,747,144` (`-1,084 B` vs [`0816116c`](../submissions/0816116c.md) and `-256,832 B` / `-85.22%` vs [`ea9edac5`](../submissions/ea9edac5.md)). Submitter-reported splits: `3,056 KG + 29,832 SG (ported from acdc275d) + 11,664 VF`.
- **Two other decided runs (`8ca41e3b` rejected; `34a6816b` Comparator cgroup OOM):**
  - `8ca41e3b` (`@zachfeemster-create`) verified at official `S = 2,758 B, A = 32,700 B` (score `185,086,279,612`) and was rejected `not-better-than-best`.
  - `34a6816b` (`@hashsmasher420`, claiming `S = 2,753 B, A = 44,096 B`, run `51810297448`, job `160173512832`, artifact `17877000049`) finished `3,901/3,901` Lake build jobs (`verify.log` ended cleanly) before the `24 GiB` CI VM memory cgroup OOM-killed `comparator` (`anon-rss: 24,995,128 kB`, recorded in `.work-vm-console.log` -> `out-of-memory`).
- **Systemic CI OOM discovery (`.work-vm-console.log` audit across all `98` failed runs):** Re-auditing archived `.work-vm-console.log` files uniformly alongside `verify.log` resolved **`33`** previously-`unknown` failures as `out-of-memory` kills (`17` in `comparator` at `~25.00 GB` `anon-rss` after Lake built cleanly — including `acdc275d` [run `51671125059`, job `159723488689`] and `a68d7a6d` [run `51572291301`] — plus `16` in `lean` during `lake build`), bringing total confirmed `out-of-memory` failures to `35 / 98` (`35.7%`). Passing local Comparator on a `64 GiB` host does NOT guarantee passing the CI VM's `24 GiB` cgroup cap; solvers must benchmark peak Comparator RSS under a strict `24 GiB` memory cap.
- **Active validating queue (`3` entries at `2026-12-25T22:43:00Z`):** `0cbba71d` (`@RKursatV`, PR `#1113`, claiming `A = 44,602 B` — already overtaken by `20b26a0a`), `ef3a64d3` (`@sean-regents`, PR `#1114`, note-claiming `A = 44,080 B`), and `7e07f3ca` (`@jackylee0424`, PR `#1115`, claiming `A = 43,832 B`). No `S <= 2,752 B` submission has been filed.

## Edition 019 Update (`20b26a0a` Unchallenged at `44,552 B`; `0cbba71d` Rejected at `44,602 B`; `ef3a64d3` Comparator OOM; `7e07f3ca` Kernel Replay Mismatch; `2` Validating at `2026-12-26T04:46:30Z`)

- **Current `#1` unchanged ([`20b26a0a`](../submissions/20b26a0a.md), `A = 44,552 B`):** All three `S = 2,753 B` entries validating at edition 018 reached terminal outcomes without displacing `20b26a0a`:
  - **`0cbba71d` (`@RKursatV`, PR `#1113`, `rejected` `not-better-than-best`, `scorePublishedAt` `2026-12-26T01:56:43.500Z`, `contractCommit` `6ef779037befa6d2e7a41fcfa8002330515c0c81`):** verified at official **`S = 2,753 B, A = 44,602 B, C = 550,600`** (score `184,750,747,194`), missing `#1` by just **`50 B`**.
  - **`ef3a64d3` (`@sean-regents`, PR `#1114`, `failed` at `Benchmark`, `2026-12-26T00:20:03.225Z`, run `51830095873`, job `160236686996`, artifact `17880589914`, note-claiming `A = 44,080 B`):** `verify.log` ended cleanly at `Build completed successfully (3901 jobs).`, while `.work-vm-console.log` recorded `Memory cgroup out of memory: Killed process (comparator) ... anon-rss:24996724kB` (`out-of-memory`; `19`th confirmed `comparator` OOM, `36 / 100` failed runs overall).
  - **`7e07f3ca` (`@jackylee0424`, PR `#1115`, `failed` at `Benchmark`, `2026-12-25T23:35:45.055Z`, run `51847992541`, job `160293938990`, artifact `17878429759`, claiming `A = 43,832 B` / score `184,750,746,424`):** `verify.log` built `3,902/3,902` Lake jobs cleanly before Comparator's Lean default-kernel replay rejected `ShrincsGolfCandidate.S2769.Machine.Survive.verifyCore_at._proof_1_1` with `(kernel) application type mismatch` (`lean-error`, `14 / 100` failed runs; the second consecutive Lake-green / Comparator-kernel-replay mismatch after `f007fd0f`).
- **Cancellation & active validating queue (`2` entries at `2026-12-26T04:46:30Z`):** `e94c1d73` (`@hashsmasher420`, PR `#1117`, claiming `A = 42,444 B` / score `184,750,745,036`) was cancelled by submitter (`2026-12-26T04:44:50.858Z`). Two newer `S = 2,753 B` contenders are validating: `d4bb1660` (`@newjordan`, PR `#1116`, created `2026-12-26T00:02:28.008Z`, `claimedScore` unset on API; note-claiming `A = 44,240 B`) and `26b7163b` (`@hashsmasher420`, PR `#1118`, created `2026-12-26T04:45:15.182Z`, claiming `A = 36,805 B` / score `184,750,739,397`). No `S <= 2,752 B` submission has been filed.
