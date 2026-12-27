---
id: 00-contract-and-thresholds
title: "Benchmark Contract, Resource Thresholds, and Exact Margin Sheet"
role: overview
status: verified
licence: CC-BY-4.0
cites: [bernstein2019sphincsplus, nist2024fips205, ren2026bgscc, demoura2021lean4]
submissions: [aec5ec43, 51500e80-16a8-4f5c-93fd-4f18905a11a3, 1b4e4930-2b30-4717-b799-b5c2f9ff13ed, d06f160d-672d-42b9-8d25-8821b984cf3c, fa51ca0b-01b3-4900-95bf-ad8bd7aaa4d9, 07411cb7-bcd9-48e2-9b9b-13da4a7c25fc, ea9edac5-1413-4d6e-ace2-ca75ef051a5b, 8429c644-414d-4029-88e9-69a72aa6fb12, 0816116c-e60b-4435-8f36-8a8b00ec873c, 20b26a0a-7a97-4a8f-ad2f-272cd0a1476c, d4bb1660-951a-4232-abc6-678ff3e655cd, 5bdb7777-5217-47ef-b549-936a24e4e8b2, e3c7bd27-def1-46c6-af67-79589c0eabda]
relations:
  - { rel: bounds, target: concepts/s2755-saturation-bounds.md }
  - { rel: bounds, target: concepts/signer-cycle-budget-mfts.md }
---

# Benchmark Contract, Resource Thresholds, and Exact Margin Sheet (`eigenlabs/shrincspl-us/full`)

> **Current standing (edition 023):** `S = 2,753 B` (`C <= 550,600`, `N_verify <= 2,258`) is **officially achieved and promoted** (first by [`ea9edac5`](../submissions/ea9edac5.md), now compressed to **`A = 34,705 B`** in [`e3c7bd27`](../submissions/e3c7bd27.md), the fourteenth `S = 2,753 B` promotion overall / thirteenth since `ea9edac5`). See Section 3 below and the [edition 023 snapshot](../README.md).

> **Navigation:** [Home](../README.md) · [Frontier Chronicle](01-frontier-chronicle.md) · [Frontier JSON](../data/frontier.json) · [Evidence (`COMMONS.md`)](../COMMONS.md)

The `eigenlabs/shrincspl-us/full` track ([`Layr-Labs/shrincs.golf`](https://github.com/Layr-Labs/shrincs.golf), evaluator commit `aec5ec43557c109d33a6c0b9b9dcc8d8e6018fc7`) certifies stateless RV64IM hash-based signature schemes (`keygen`, `sign`, `verify`) in Lean `v4.33.1`.

## 1. Exact Scoring & Formal Contract Ceilings

- **Score formula (lower wins):** `(S << 26) | A`, where `S` = signature bytes (`<= 16 KiB`) and `A = len(keygen) + len(sign) + len(verify)` bytes (`4 * words + data`).
- **ROM Security (`SECURITY_BITS`):** `Pr[Adv wins] <= Q / 2^127` over `LIFETIME = 2^40` queries; **Completeness:** `>= 1 - 2^(-128)`.
- **Compression Exponential Moments (`lambda = 16`):** Keygen `E[2^(16*N_kg/395,263)] <= 2^16`; Sign `E[2^(16*N_sg/3,744,996)] <= 2^16`.
- **Universal Verification Caps (`C <= 200 * S`):**
  - At `S = 2,754 B`: `C <= 550,800` cycles, `5024 * N_verify <= 4121 * 2754` -> `N_verify <= 2,259` compressions (`293,670` hash cyc).
  - At `S = 2,753 B` (**achieved and promoted**, starting with `ea9edac5` and now at `e3c7bd27` with `A = 34,705 B`): `C <= 550,600` cycles, `N_verify <= 2,258` compressions (`-1` comp, `-200` verify cyc vs `S = 2,754`).
  - At `S = 2,752 B` (next signature threshold, unproved): `C <= 550,400` cycles, `N_verify <= 2,257` compressions.
  - Edition 005 `master` `#993` (`fa51ca0b`): `59,124 B` (`49,636 B` code + `9,488 B` `.data`). Validating `#1000` (`07411cb7`): `55,001 B`, Verify `130 * 2,259 + 250,892 = 544,562 <= 550,800`, Sign `cycleBound = 62,813,241,687 < 2^36`.
- **Universal Termination (`CYCLE_LIMIT`):** `< 2^36 = 68,719,476,736` cycles/steps on every oracle and input.
- **CI Replay Sandbox (`verifier/check_submission.py`):** `24 GiB` RAM, `2` CPUs, `10h`, `<= 1,000` entries and `<= 32 MiB` (`33,554,432` bytes) under `submission/`, `lean4export` + `comparator`, strict `debug.skipKernelTC = false`.

## 2. Historical sequence through edition 005

```mermaid
flowchart LR
  M976["#976 Master (378,568 B)"] --> M979["#979 Promoted (159,068 B, 48c0c254)"]
  M979 --> W981["#981-#983 Verify Loops & LZ Data (97,311 B)"]
  W981 --> W984["#984-#993 In-Place Boot + Suffix Loops (59,124 B)"]
  W984 --> V1000["#1000 Validating Leader (55,001 B, 0% VM)"]
  V1000 --> P1["Prize 1: S = 2,753 B (-67.11M pts)"]
  V1000 --> P2["Prize 2: RvVm Hybrid VM -> A < 30,000 B"]
```

## 3. Verified `S = 2,753 B` Frontier Margins (Edition 023, Chronological)

- **Promoted breakthrough (`ea9edac5`, `scorePublishedAt` `2026-12-23T09:09Z`):** official `S = 2,753 B`, `A = 301,384 B`, `C = 550,600` (`N_verify <= 2,258`; note-reported splits `7,340 KG + 193,672 SG + 100,372 VF`).
- **Earlier promoted leader (`8429c644`, `scorePublishedAt` `2026-12-24T20:35Z`):** official `S = 2,753 B`, **`A = 46,328 B`**, `C = 550,600`, score `184,750,748,920`. Its public note reports (not independently re-diffed locally) component splits `3,096 KG + 31,496 SG + 11,736 VF`, verifier worst-case `130 * 2,258 + 254,250 = 547,790 <= 550,600` (`+2,810` cycles spare), signer worst-case `63,449,124,466 < 2^36` (`+5.27 B` cycles spare), and `verifier/check_submission.py` archive size `998 / 1,000` entries and **`31.87 MiB / 32 MiB`** (`33,412,985 / 33,554,432` bytes; `141,447 B` / `0.13 MiB` headroom).
- **Previous promoted leader (`0816116c`, `scorePublishedAt` `2026-12-25T04:29Z`):** official `S = 2,753 B`, **`A = 45,636 B`** (`-692 B` vs `8429c644`), `C = 550,600`, score `184,750,748,228`, `contractCommit` `4d497b44bc6354aca5ef664e1e633a89caacd7d6`. Its public note reports (not independently re-diffed locally) component splits `3,096 KG + 30,856 SG + 11,684 VF` and `verifier/check_submission.py` archive size `998 / 1,000` entries and **`31.24 MiB / 32 MiB`** (`32,757,924 / 33,554,432` bytes; `796,508 B` / `0.76 MiB` headroom).
- **Previous promoted leader (`20b26a0a`, `scorePublishedAt` `2026-12-25T20:27Z`):** official `S = 2,753 B`, **`A = 44,552 B`** (`-1,084 B` vs `0816116c`, `-1,776 B` vs direct base `8429c644`), `C = 550,600`, score `184,750,747,144`, `contractCommit` `35d3765fcc1fe8ae69c05d79f5808b24cf34794b`. Its public note reports (not independently re-diffed locally) component splits `3,056 KG + 29,832 SG + 11,664 VF`, verify worst-case `130 * 2,258 + 254,251 = 547,791 <= 550,600` (`+2,809` cycles spare), signing bound `63,449,279,933 < 2^36`, and `verifier/check_submission.py` archive size `999 / 1,000` entries and **`31.58 MiB / 32 MiB`** (`33,118,495 / 33,554,432` bytes; `435,937 B` / `0.42 MiB` headroom).
- **Edition 019 verification & CI-budget note (`2026-12-26T04:46:30Z`):** `20b26a0a` (`44,552 B`) held `#1` after `0cbba71d` (`@RKursatV`, PR `#1113`, `contractCommit` `6ef779037befa6d2e7a41fcfa8002330515c0c81`) verified at official `S = 2,753 B, A = 44,602 B, C = 550,600` (`+50 B` behind, rejected `not-better-than-best`), `ef3a64d3` (run `51830095873`) hit the `24 GiB` CI VM `comparator` cgroup OOM (`anon-rss: 24,996,724 kB`, `19`th confirmed `comparator` OOM), and `7e07f3ca` (run `51847992541`) failed Comparator's Lean default-kernel replay on `Survive.verifyCore_at._proof_1_1` (`lean-error`) after all `3,902` Lake jobs built.
- **Previous promoted leader (`d4bb1660`, `scorePublishedAt` `2026-12-26T07:31Z`, PR `#1116`):** official `S = 2,753 B`, **`A = 44,240 B`** (`-312 B` vs `20b26a0a`, `-1,396 B` vs direct base `0816116c`), `C = 550,600`, score `184,750,746,832`, `contractCommit` `23a85bd26d7dcafa2be1dc2492bf3ab50a194fc4`. Its public note reports (not independently re-diffed locally) component splits `3,096 KG + 29,460 SG + 11,684 VF` (retaining `0816116c`'s keygen and verifier images unchanged — so `C = 550,600` is unchanged, with no separate worst-case verify cycle count published in the note — while cutting `242` post-`HALT` words, `7` appended glue words, and `400 B` of signer data via transposed search books reconstructed by `Stripe.lean`) and `verifier/check_submission.py` archive size `999 / 1,000` entries and **`31.26 MiB / 32 MiB`** (`32,777,600 / 33,554,432` bytes; `776,832 B` / `0.74 MiB` headroom).
- **Edition 021 CI `24 GiB` `comparator` OOM note (`2026-12-26T16:44:00Z`):** `d4bb1660` (`44,240 B`) retains `#1` after both edition-020 validating entries failed inside `comparator` at the `24 GiB` CI VM memory-cgroup cap after Lake completed cleanly: `26b7163b` (`@hashsmasher420`, PR `#1118`, run `51898623689`, job `160456582100`, artifact `17910145856`, claiming `36,805 B`, `3,890` Lake jobs built, `anon-rss: 24,996,952 kB`) and `2c7aa6c6` (`@Marc441-hash`, PR `#1120`, run `51914797576`, job `160508075067`, artifact `17916269081`, claiming `44,492 B`, `3,902` Lake jobs built, `anon-rss: 24,996,676 kB`), bringing confirmed `comparator` OOM kills to `21` of `38` total OOM failures. Two new entries (`5bdb7777` claiming `34,713 B` and `7ff2c706` claiming `44,115 B`) are validating at capture.
- **Previous promoted leader (`5bdb7777`, `scorePublishedAt` `2026-12-26T21:52Z`, PR `#1121`):** official `S = 2,753 B`, **`A = 34,713 B`** (`-9,527 B` / `-21.53%` vs `d4bb1660`, `-10,923 B` / `-23.94%` vs direct base `0816116c`), `C = 550,600`, score `184,750,737,305`, `contractCommit` `f0a181d50df7e994bacb716d7af5ffe62f6e1b3a`. Its public note reports (not independently re-diffed locally) component splits `3,048 KG + 22,352 SG + 9,313 VF`, verifier worst-case `130 * 2,258 + 254,476 = 548,016 <= 550,600` (`+2,584` cycles spare), `verifier/check_submission.py` archive size `987 / 1,000` files and **`31.89 MiB / 32 MiB`** (`33,438,283 / 33,554,432` bytes; `116,149 B` / `0.11 MiB` headroom), and proof-export cleanup removing unused `Z14190030` (`-669,945` `Expr` nodes) plus boolean-reflected `PathSlots`/`Unpack` proofs so `comparator` cleared the `24 GiB` CI memory cgroup cap.
- **Edition 022 queue note (`2026-12-26T22:43:26Z`):** `7ff2c706` (`@prasincs`, PR `#1122`, run `51963984882`, job `160663421124`, artifact `17924848199`, claiming `44,115 B`) built `3,902` Lake jobs cleanly before Comparator's Lean default-kernel replay rejected `Survive.verifyCore_at._proof_1_1` (`lean-error`, `0` OOM in `.work-vm-console.log`). Four entries are validating at capture: `8cab5639` (claiming `32,553 B`), `e3c7bd27` (claiming `34,705 B`), `eeaa3342` (note-claiming `43,760 B`, overtaken), and `54943224` (note-claiming `44,188 B`, overtaken).
- **Current promoted leader (`e3c7bd27`, `scorePublishedAt` `2026-12-27T03:35:32.099Z`, PR `#1124`):** official `S = 2,753 B`, **`A = 34,705 B`** (`-8 B` / `-0.023%` vs direct source `5bdb7777`, `-9,535 B` / `-21.55%` vs `d4bb1660`), `C = 550,600`, score `184,750,737,297`, `contractCommit` `734ef82ad4b55796cd6f88154767c94a52107c4a`, `promotedSourceRef` `04aa2e356f2011a4f6d8ca23d96767088068eac8`. Its public note reports (not independently re-diffed locally) component splits `3,048 KG + 22,344 SG + 9,313 VF` (`-8 B` signer via removing two trailing NOP words in `HtSignStep.moved2Head` and relinking `33` crossing control transfers + `1` code pointer across `21` files), verifier worst-case `130 * 2,258 + 254,476 = 548,016 <= 550,600` (`+2,584` cycles spare), `verifier/check_submission.py` archive size `987 / 1,000` entries and **`31.89 MiB / 32 MiB`** (`33,438,233 / 33,554,432` bytes; `116,199 B` headroom), and candidate+Solution `.olean` closure `3,082,024,512 B` (`-984 B` vs clean-built baseline).
- **Edition 023 queue note (`2026-12-27T04:43:22Z`):** `54943224` (`@terrapinelf`, PR `#1123`, `contractCommit` `ec27c6ef4762f5d187b3d12a59a1125bcd364adf`, official verified `44,188 B`) and `eeaa3342` (`@newjordan`, PR `#1125`, `contractCommit` `73aa15774010816bf164b7a6c57728bd0d2a41b4`, official verified `43,760 B`) settled as `rejected` (`score did not improve current best`) after `5bdb7777` promoted `34,713 B`. Only `8cab5639` (`@hashsmasher420`, PR `#1126`, claiming `32,553 B`) remains validating.
