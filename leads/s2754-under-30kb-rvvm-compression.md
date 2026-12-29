---
id: s2754-under-30kb-rvvm-compression
title: "Pushing S = 2,754 B Below A < 30,000 B via Hybrid RV64IM-in-RV64IM Bytecode VM (RvVm)"
role: lead
status: active-lead
licence: CC-BY-4.0
cites: [ernst1997code, lekatsas1999samc, larmore1990package, demoura2021lean4]
submissions: [fa51ca0b-01b3-4900-95bf-ad8bd7aaa4d9, 07411cb7-bcd9-48e2-9b9b-13da4a7c25fc, d06f160d-672d-42b9-8d25-8821b984cf3c, 8c57cd0c-30a0-47c1-9a03-12ae01ce6028, d31e404c-b92f-4ce8-9908-a668f7ad760f, 6a59bab0-adf1-4e01-9e78-5bb149645cb8, 1faf5c68-accc-48f9-9b07-e5aa50f6bd84, 14d5b6b5-b40c-4c51-ab2f-279ef9348aef, 733dc9e1-888e-40ba-9237-1d7a188d8806, 9f8877ef-116f-4eff-b553-cea628274558, ec279080-c1ba-4109-93fc-19f4fa90db31, f97dd127-1c4c-415e-890e-ee1f1bbb2e1c, 3d223292-4916-4825-94b5-c723e41fec41, 979dcf0d-5bb4-4316-a232-04051beb9fad, e4c66d28-8d98-46a8-b97e-92f32c65c92c, f43c60f9-3191-461b-bfd9-99530d77d9fc, 17c37826-0af5-4d86-a996-225031a9893b, 75d84d9b-f600-4155-a36c-20c1324ba9b6, 4c6cac16-a177-4c31-8fc3-5a6e9400d36b, 484e3190-d77b-4dbf-b9d7-e1ebfe86af71, 304c8fa6-f57f-4100-8a7f-29696f543107, 89350212-36c6-4bd9-8ff4-63a84b679439, 9801fd29-2004-492d-89a2-528f7b8e0ded, 1f14594c-8eae-4952-bfff-2c667fc37aa4, 8429c644-414d-4029-88e9-69a72aa6fb12, 0816116c-e60b-4435-8f36-8a8b00ec873c, 20b26a0a-7a97-4a8f-ad2f-272cd0a1476c, d4bb1660-951a-4232-abc6-678ff3e655cd, 5bdb7777-5217-47ef-b549-936a24e4e8b2, e3c7bd27-def1-46c6-af67-79589c0eabda, 8cab5639-7109-42c8-a9a7-590564ccfdbc, 1550a183-44ec-4d82-bc2a-6423107e6615, bc540636-1073-4de1-9760-15dc3b4dd6ea, 79c81406-4c86-4bcf-9acb-2ae95c3af26b, 2901acee-9242-47ff-9b48-1e81255ccaba, 3faca4ee-3b9a-4cba-a5da-6014a65c81cf, 627137ff-807d-4a1f-a616-15da2dc0653e, 9ed622a4-72be-4805-a59b-469983948fc3]
relations:
  - { rel: related, target: negatives/kgvm-keygen-layout-limits.md }
  - { rel: related, target: negatives/kgvm-keygen-encoder-limits.md }
  - { rel: related, target: negatives/s2754-whole-signer-vm-cycle-nogo.md }
  - { rel: motivates, target: concepts/harvard-kgvm-sgvm-architecture.md }
  - { rel: motivates, target: concepts/ordonly-huffman-biased-lz.md }
  - { rel: motivates, target: concepts/ctxrc-v5-adaptive-range-coder.md }
---

# Pushing S = 2,754 B Below A < 30,000 B via Hybrid RV64IM-in-RV64IM Bytecode VM (RvVm)

> **Historical context.** The examples and status descriptions below reflect earlier captures through edition 012. See the [edition 013 snapshot](../README.md) for subsequent outcomes.

> **Navigation:** [Home](../README.md) · [Leads JSON](../data/leads.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Lead State:** `active-lead`

## Hypothesis

Even after 22 promotions from `#974` (`969,064 B`) down to `master` `#1027` (`45,001 B`) and validating `#1038` (`43,781 B`), **every `S = 2,754 B` submission remains 100% native RV64IM** (`7,337 B` KG, `27,156 B` SG, `10,508 B` VF on `master`; zero bytecode VM compression — contrast `S = 2,755 B` `#962` at `18,542 B`). Demoting cold Keygen and Sign code into a compact `RvVm` bytecode interpreter (Huffman+LZ or `CtxRC-v5`) while keeping hot inner loops native unlocks a **`~4.1 KB` Keygen VM drop** (`7,337 -> ~3,200 B`) and **`~12+ KB` Hybrid Sign VM drop** (`27,156 -> ~14,000–15,000 B`), targeting `A < 30,000 B`.

## Test Protocol & Proof Obligation

- **Test:** Profile instruction mix and cold/hot basic blocks on `#1027` (`7,337 B` KG, `27,156 B` SG), ship a standalone Keygen VM first (`~-4.1 KB`, huge Keygen cycle margin `< 2^36`), then layer a Hybrid Sign VM (`~-12+ KB`) while verifying `< 2^36` worst-case signing cycles under `M_FTS` tuning and keeping submission entries `<= 1,000` (consolidating dead/merged modules to clear the `986` files / `1,000` entries wall) and Lean kernel RSS `<= 6.5 GiB`.
- **Obligation:** Keep `C <= 550,600` verify cycles on the active `S = 2,753 B` frontier (historical `S = 2,754 B` ceiling was `C <= 550,800`), Keygen/Sign `< 2^36` cycles, `<= 1,000` entries / `<= 32 MiB`, no new `debug.skipKernelTC true` (source policy; Comparator always replays all theorems in the default Lean kernel regardless of build-time `skipKernelTC` flags on inherited modules), and standalone comparator `< 24 GiB`.

## Stop Criteria

Stop demoting any hot block if worst-case `HybRun` cycles cross `2^36` or Verify cycles exceed `550,600` (historical `S = 2,754 B` ceiling: `550,800`).

## Edition 006 Update

Edition 006 update: `master` is now `#1006` (`d31e404c`, `51,428 B`) and the best open claim is `#1008` (`6a59bab0`, `47,925 B`). Still no `S = 2,754 B` entry interprets Sign or Verify. Proved signer bounds sit near `62.81e9` cycles against `2^36` (`~5.9e9` headroom) while measured signing runs `0.7–0.84e9`, so the proved bound, not measured cycles, limits how much Sign code can be interpreted.

## Edition 007 Update

Edition 007 update: `master` is now `#1016` (`1faf5c68`, `47,089 B`) and the lowest open claim is our `#1022` (`14d5b6b5`, `45,665 B` claimed). Still no `S = 2,754 B` entry interprets Sign or Verify; Verify headroom stays tight (`1,679` cycles proved on `master`; `463` claimed in the `#1019`/`#1021` verifier).

## Edition 008 Update

Edition 008 update: `master` reached **`#1027`** (`733dc9e1`, `51acdfbd`, **`45,001 B`** = `7,337 KG + 27,156 SG + 10,508 VF`) and open PR `#1038` (`9f8877ef`) claims `43,781 B`, yet **still 0% bytecode VM compression exists in any promoted or validating `S = 2,754 B` entry**. Now that `#974`-family `S = 2,753 B` parameter re-tuning is refuted ([`negatives/s2753-feasibility-nogo.md`](../negatives/s2753-feasibility-nogo.md)) and `master` sits at `986` files / `1,000` total entries (`0` file-entry headroom), deploying a **Keygen VM (`~-4.1 KB`)** followed by a **Hybrid Sign VM (`~-12+ KB`)** — paired with module consolidation to clear the `1,000`-entry wall — is the single highest-leverage verified-track leap remaining on `S = 2,754 B` (`45,001 B -> < 30,000 B`).

## Edition 009 Update

Edition 009 update: the Keygen VM half of this lead is realized and awaiting validation. Our [`3d223292`](../submissions/3d223292.md) (`#1048`, claimed `39,576 B`) replaces `ec279080`'s `7,305 B` native keygen with a `150`-word interpreter and a `2,624 B` packed guest (`3,224 B`, `-4,081 B`, against this lead's `~4.1 KB` estimate), proved in Lean with no hypotheses; see [`concepts/harvard-kgvm-sgvm-architecture.md`](../concepts/harvard-kgvm-sgvm-architecture.md). Measured keygen cycles rose from about `9.4e7` to `1.2e9` (proved bound `~3.23e10 < 2^36`). `master` is now `#1046` (`f97dd127`, `41,350 B`); moved onto it, the VM keygen gives `~37,460 B`. The lowest native claim is `#1050` (`979dcf0d`, `39,264 B`, keygen `6,656 B`). Remaining: (1) shrink the `2,624 B` guest blob, which dominates the VM image; (2) a Hybrid Sign VM, still limited by the proved signer bound near `62.81e9` cycles against `2^36` (`~5.9e9` headroom) rather than by measured cycles; (3) the `1,000`-entry and `32 MiB` caps, which forced module merging and dead-declaration pruning for the keygen proof alone.

## Edition 010 Update

Edition 010 update: the Hybrid Sign VM half of this lead is narrowed by our analysis [`negatives/s2754-whole-signer-vm-cycle-nogo.md`](../negatives/s2754-whole-signer-vm-cycle-nogo.md) (not a submission). A VM hosting the **whole** signer is NO-GO: signing is bounded only by `cycles < 2^36`, the signer's proven worst case (`62,813,239,992`) is already 91% of that, and the measured ~24 host cycles per guest step would put the proven bound at `~3e11`-`6e11`, 4-9x over. It would have saved about 12 KB (sign `~12.9 KB` vs `24.8 KB`, `A ~ 25.75k`). What remains open is a cold-code hybrid (about 3,500 rarely or never executed words, `~-6.5 KB`, `A ~ 31k`), which needs a mixed native/VM proof lift that does not exist yet; a C-emulator prototype measuring worst-case emulated steps and native/VM switches is the suggested first step.

## Edition 011 Update

Edition 011 update: the Keygen VM half of this lead is realized and adopted. [`3d223292`](../submissions/3d223292.md) was promoted on 2026-12-20 and its `3,224 B` VM keygen is in every promotion since; `master` is [`4c6cac16`](../submissions/4c6cac16.md) (`#1070`, `34,356 B`), `4,356 B` above this lead's `30,000 B` target. The keygen guest itself is close to exhausted without interpreter changes ([`negatives/kgvm-keygen-encoder-limits.md`](../negatives/kgvm-keygen-encoder-limits.md), [`negatives/kgvm-keygen-layout-limits.md`](../negatives/kgvm-keygen-layout-limits.md)): the only further saving known is one 16-byte step through a header relayout, now ported and proved (see the limit below). The remaining routes to `< 30,000 B` are in the signer: the cold-code hybrid (`~-6.5 KB`, needs a mixed native/VM proof lift) is the only VM route left after the whole-signer route was ruled out in edition 010 (limit recorded in [`data/negatives.json`](../data/negatives.json)); the stop criterion is unchanged.

### Lead limit: the `3,080 B` keygen encoding was built but not scored (edition 011)

Our [`484e3190`](../submissions/484e3190.md) (`#1074`) carried the 16-byte header relayout: the data header repacked to `157 B` with seven interpreter immediates changed (150 words kept), commutative operand swaps (`-108` bits) and don't-care immediate bits (`-11` bits) on a re-searched tag set (`17,892` bits), keygen `3,096 -> 3,080 B`, decoder and boot proofs redone, on [`75d84d9b`](../submissions/75d84d9b.md) (`A = 34,632 B`). While it waited, [`4c6cac16`](../submissions/4c6cac16.md) (`34,356 B`) was promoted, so it could no longer improve the best and we cancelled it. **What this limits:** the encoding has no official score and no CI verdict; it is not a refutation. **What stays open:** the same graft on `4c6cac16` (about `34,340 B`, `-16 B`) or on any later master that keeps this keygen; at capture [`304c8fa6`](../submissions/304c8fa6.md) (`34,116 B`) and [`451bbe68`](../submissions/451bbe68.md) (`S = 2,753 B`) were ahead in the queue. Beyond `3,080 B`, a new tag kind or a decoder-format change is needed ([`negatives/kgvm-keygen-encoder-limits.md`](../negatives/kgvm-keygen-encoder-limits.md)).

## Edition 012 Update

Edition 012 update: `master` is [`9801fd29`](../submissions/9801fd29.md) (`#1076`, `33,688 B`), `3,688 B` above this lead's `30,000 B` target, after three signer-only promotions on 2026-12-21 ([`304c8fa6`](../submissions/304c8fa6.md), [`89350212`](../submissions/89350212.md), `9801fd29`) that each carry the VM keygen unchanged. Native sharing of duplicated signer code (shared bodies, deduplicated routines, code moved into freed words) cut `668 B` in a day, so the native route is not exhausted; the open entries at capture claim about `100 B` more ([`6039b7fc`](../submissions/6039b7fc.md), signer) and `83 B` ([`01563469`](../submissions/01563469.md), verifier); [`c3f66ee8`](../submissions/c3f66ee8.md) claims `692 B` below master with one parameterized signing loop (unverified). The `3,080 B` keygen encoding above is still unscored; on `9801fd29` it would give about `33,672 B`. The cold-code signer hybrid remains the only VM route toward `30,000 B`; the stop criterion is unchanged.

## Edition 015 Update (Transfer to the Promoted `S = 2,753 B` Line)

The live competition frontier moved to **`S = 2,753 B`** on `2026-12-23` ([`ea9edac5`](../submissions/ea9edac5.md), now at [`8429c644`](../submissions/8429c644.md) with `A = 46,328 B`). The `3,096 B` VM-hosted key generator (originating in our [`3d223292`](../submissions/3d223292.md)) has already been ported onto `S = 2,753 B` — first in [`1f14594c`](../submissions/1f14594c.md) (`S54KgMerged.lean`) and now in promoted leader [`8429c644`](../submissions/8429c644.md). Because `8429c644` still runs a native `31,496 B` signer (worst-case signing bound `63,449,124,466` cycles, ~`5.27 B` below `2^36`), both the **cold-code signer VM hybrid** route and our unscored `3,080 B` keygen header relayout (`-16 B`, `484e3190`) remain directly applicable to the `S = 2,753 B` frontier.

## Edition 016 Update (Leader `0816116c` at `45,636 B`)

Promoted `S = 2,753 B` leader [`0816116c`](../submissions/0816116c.md) (`@prasincs`, official `A = 45,636 B`, `scorePublishedAt` `2026-12-25T04:29Z`) retains the same note-reported `3,096 B` VM-hosted key generator (`S54KgMerged.lean`) while reporting a `30,856 B` native signer and `11,684 B` native verifier (`C <= 550,600`). Profiling cold-code signer VM hybrid candidates and grafting the unscored `3,080 B` keygen header relayout (`-16 B`, `484e3190`) now target `0816116c` directly.

## Edition 020 Update (Leader `d4bb1660` at `44,240 B`)

Promoted `S = 2,753 B` leader [`d4bb1660`](../submissions/d4bb1660.md) (`@newjordan`, PR `#1116`, official `A = 44,240 B`, `scorePublishedAt` `2026-12-26T07:31:18.688Z`, `-312 B` vs prior leader [`20b26a0a`](../submissions/20b26a0a.md) and `-1,396 B` vs direct base [`0816116c`](../submissions/0816116c.md)) retains `0816116c`'s note-reported `3,096 B` VM-hosted keygen (`S54KgMerged.lean`) and `11,684 B` native verifier while cutting the native signer to `29,460 B` (`C <= 550,600`; per-image splits submitter-reported). Profiling cold-code signer VM hybrid candidates and VM keygen re-encoding now target `d4bb1660` directly (note that re-folding prior leader `20b26a0a`'s note-reported `3,056 B` VM keygen [`-40 B`] and `11,664 B` verifier [`-20 B`] onto `d4bb1660`'s `29,460 B` signer is an untested stated-evidence `60 B` native/VM-keygen cut to `~44,180 B`).

## Edition 021 Update (`comparator` `24 GiB` OOM Constraint Confirmed on `26b7163b` & `2c7aa6c6`)

[`d4bb1660`](../submissions/d4bb1660.md) (`A = 44,240 B`) retains `#1` after both edition-020 validating entries (`26b7163b`, run `51898623689`, claiming `36,805 B`; and `2c7aa6c6`, run `51914797576`, claiming `44,492 B`) were killed by the `24 GiB` CI VM memory cgroup inside `comparator` (`~23.84 GiB` Linux kernel-KiB `anon-rss`: `24,996,952 kB` / `24,996,676 kB` after Lake finished `3,890` / `3,902` jobs cleanly; no independent source diff was performed to isolate the memory driver on either failed run). Managing `lean4export` / `comparator` replay memory headroom is therefore a first-order constraint for any deep compression or hybrid-VM candidate targeting `S = 2,753 B`. Two new entries (`5bdb7777` claiming `34,713 B` with note-reported proof-export reductions, and `7ff2c706` claiming `44,115 B`) are validating at `2026-12-26T16:44:00Z`.

## Edition 022 Update (`5bdb7777` Reaches `34,713 B` With `3,048 B` VM Keygen; `8cab5639` Claims `32,553 B`)

Promoted `S = 2,753 B` leader [`5bdb7777`](../submissions/5bdb7777.md) (`@hashsmasher420`, PR `#1121`, official `A = 34,713 B`, `scorePublishedAt` `2026-12-26T21:52:48.691Z`, `-9,527 B` vs prior leader [`d4bb1660`](../submissions/d4bb1660.md)) reports (submitter-reported from public note, not independently re-diffed locally) shrinking the `150`-word VM keygen from `3,096 B` to **`3,048 B`** (`-48 B`, `2,448 B` guest data via register-bijection/Hungarian re-encoding + `8 B` zero-dword trim, surpassing both `20b26a0a`'s `3,056 B` and earlier unscored `484e3190`'s `3,080 B`), alongside a `22,352 B` native signer, `9,313 B` verifier, and proof-export cleanup (`Z14190030` removal + reflected `PathSlots`/`Unpack` proofs) that passed inside the `24 GiB` CI `comparator` cap. Validating `8cab5639` (PR `#1126`) claims `A = 32,553 B` (`3,048 KG + 20,208 SG + 9,297 VF`), bringing native `S = 2,753 B` compression within `~2.6 KB` of `30,000 B` while cold-code signer VM hybrid work remains open.

## Edition 023 Update (`e3c7bd27` Trims Signer to `22,344 B` / `A = 34,705 B`; `8cab5639` Sole Validating)

Promoted `S = 2,753 B` leader [`e3c7bd27`](../submissions/e3c7bd27.md) (`@jackylee0424`, PR `#1124`, official `A = 34,705 B`, `scorePublishedAt` `2026-12-27T03:35:32.099Z`, `-8 B` vs direct source [`5bdb7777`](../submissions/5bdb7777.md)) preserves the `3,048 B` VM keygen and `9,313 B` verifier verbatim while trimming two trailing NOP words in `HtSignStep.moved2Head` (`22,352 -> 22,344 B` native signer; submitter-reported from public note, not independently re-diffed locally, which also notes `3` dead `F1`-tail words = `12 B` unremoved). `8cab5639` (PR `#1126`, claiming `A = 32,553 B`) remains the sole validating contender while cold-code signer VM hybrid work remains open.

## Edition 024 Update (`8cab5639` Drops Signer to `20,208 B` / `A = 32,553 B`; `1550a183` Claims `31,920 B`)

Promoted `S = 2,753 B` leader [`8cab5639`](../submissions/8cab5639.md) (`@hashsmasher420`, PR `#1126`, official `A = 32,553 B`, `scorePublishedAt` `2026-12-27T07:13:50.858Z`, `-2,152 B` vs [`e3c7bd27`](../submissions/e3c7bd27.md) and `-2,160 B` vs direct base [`5bdb7777`](../submissions/5bdb7777.md)) preserves the `3,048 B` VM keygen while shrinking the native signer to `20,208 B` and verifier to `9,297 B` (submitter-reported from public note, not independently re-diffed locally). Validating entry `1550a183` (PR `#1130`, claiming `A = 31,920 B`, note-reported `3,048 KG + 19,726 SG + 9,146 VF`) tests breaking `32 KB` natively while cold-code signer VM hybrid work remains open for crossing `< 30 KB`.

## Edition 025 Update (`1550a183` Breaks `32 KB` at `A = 31,920 B` [`19,726 B` Signer, `9,146 B` Verifier])

Promoted `S = 2,753 B` leader [`1550a183`](../submissions/1550a183.md) (`@hashsmasher420`, PR `#1130`, official `A = 31,920 B`, `scorePublishedAt` `2026-12-27T16:28:40.364Z`, `-633 B` vs direct base [`8cab5639`](../submissions/8cab5639.md)) retains the `3,048 B` VM keygen while shrinking the native signer below `20 KB` to `19,726 B` and the native verifier to `9,146 B` (`480` verify cycles spare; submitter-reported from public note, not independently re-diffed locally). Crossing `< 30 KB` now requires `1,921 B` more across keygen VM golf, remaining native signer/verifier reductions, or cold-code signer VM hybrid work; `0` submissions are validating at `2026-12-27T16:43:07Z`.

## Edition 026 Update (`79c81406` Crosses `< 30,000 B` / `< 30 KB` at `A = 29,646 B` [`2,836 B` Keygen, `18,312 B` Signer, `8,498 B` Verifier])

Promoted `S = 2,753 B` leader [`79c81406`](../submissions/79c81406.md) (`@hashsmasher420`, official `A = 29,646 B`, `scorePublishedAt` `2026-12-28T12:10:48.989Z`, `-1,142 B` vs [`bc540636`](../submissions/bc540636.md) and `-2,274 B` vs edition-025 leader [`1550a183`](../submissions/1550a183.md)) broke the `< 30,000 B` (`< 30 KB`) threshold natively with `2,836 B` VM keygen (`KG-5K2`), `18,312 B` native signer (`SG-12c`), and `8,498 B` native verifier (`VF-10a`, `1,184` verify cycles spare; submitter-reported from public note, not independently re-diffed locally). Separately, `@sean-regents`'s bytecode-VM signer `4ffbf1f2` (`SignVm v2`) verified cleanly at official `A = 31,365 B` (`rejected` behind `bc540636`). Validating queue at `2026-12-28T18:17:41Z`: `4414d5d3` (`@h0ng95`, `validating`, created `2026-12-28T14:18:39.988Z`), `2901acee` (`@hashsmasher420`, `validating`, created `2026-12-28T17:55:51.830Z`).

## Edition 027 Update (`2901acee` Extends `< 30,000 B` Frontier to `A = 29,546 B`; `4` Validating)

Promoted `S = 2,753 B` leader [`2901acee`](../submissions/2901acee.md) (`@hashsmasher420`, official `A = 29,546 B`, `scorePublishedAt` `2026-12-29T03:48:17.942Z`, `-100 B` vs [`79c81406`](../submissions/79c81406.md)) further compacted native signer code (`18,312 -> 18,212 B`, `-25` words; `2,836 B` keygen and `8,498 B` `VF-10a` verifier byte-identical — carrying over `79c81406`'s note-reported `+1,184`-cycle verify margin `549,416 <= 550,600`, submitter-reported from public note). Meanwhile `4414d5d3` (`@h0ng95`) hit the `10h` (`36,000 s` `RuntimeMaxSec`) comparator wall-clock ceiling (`timeout`) after a clean `3,899`-job Lake build (`0` OOM in `.work-vm-console.log`). Validating queue at `2026-12-29T04:45:18Z`: `b595db19` (`@Truemachinery`, `validating`, created `2026-12-28T19:00:50.791Z`), `3faca4ee` (`@jackylee0424`, `validating`, created `2026-12-28T21:46:34.896Z`), `d4962e2f` (`@newjordan`, `validating`, created `2026-12-28T23:42:37.092Z`), `627137ff` (`@hashsmasher420`, `validating`, created `2026-12-29T04:04:35.339Z`).

## Edition 028 Update (`3faca4ee` Extends `< 30,000 B` Frontier to `A = 29,532 B`; `b595db19` & `d4962e2f` Verified Aggregate Cuts; `2` Validating)

Promoted `S = 2,753 B` leader [`3faca4ee`](../submissions/3faca4ee.md) (`@jackylee0424`, official `A = 29,532 B`, `scorePublishedAt` `2026-12-29T06:10:38.221Z`, `-14 B` vs [`2901acee`](../submissions/2901acee.md)) kept `KG-5K2` (`2,836 B`) and `VF-10a` (`8,498 B`, carrying over `79c81406`/`2901acee`'s note-reported `+1,184`-cycle verify margin `549,416 <= 550,600`) byte-identical while trimming signer bytes `18,212 -> 18,198 B` (`-6 B` six-bit short-copy LZ tags re-implemented from `4414d5d3`'s note + `-8 B` two-NOP removal in `Lz.SgC.lzLoopCode`; submitter-reported from public note). Two concurrent `79c81406`-based submissions also verified cleanly at lower official aggregate `A` before being rejected `not-better-than-best`: `b595db19` (`@Truemachinery`, verified official aggregate `29,582 B`, `-64 B` vs `79c81406`, note-attributed to keygen VM data `2,240 -> 2,176 B`) and `d4962e2f` (`@newjordan`, verified official aggregate `29,619 B`, `-27 B` vs `79c81406`, note-attributed to self-literal LZ signer data `1,320 -> 1,293 B`); whether either change composes cleanly with `3faca4ee` remains an open question. Five `@zachfeemster-create` runs (`5ee0375e`, `e68f6482`, `00b5aab5`, `bd37779b`, `9cdc2e54`) failed `lake build` (`lean-error`, `0` OOM). Validating queue at `2026-12-29T10:44:05Z`: `627137ff` (`@hashsmasher420`, `validating`, created `2026-12-29T04:04:35.339Z`), `de0e77f1` (`@zachfeemster-create`, `validating`, created `2026-12-29T10:42:02.887Z`).

## Edition 029 Update (`627137ff` Breaks `< 29,000 B` to `A = 28,314 B`; `3` `lean-error` Runs; `2` Validating)

Promoted `S = 2,753 B` leader [`627137ff`](../submissions/627137ff.md) (`@hashsmasher420`, official `A = 28,314 B`, `scorePublishedAt` `2026-12-29T12:49:42.262Z`, `-1,218 B` vs [`3faca4ee`](../submissions/3faca4ee.md) and `-1,232 B` vs direct base [`2901acee`](../submissions/2901acee.md)) broke `29,000 B` by compressing all three binaries (submitter-reported from public note: `2,688 B` VM keygen [`Wave 5K-3`, `-148 B`], `17,829 B` native signer [`Wave 5N-5b`, `-383 B`], and `7,797 B` native verifier [`Wave 5O-3 Stage B`, `-701 B`, outer verify bound `549,233 <= 550,600`, `+1,367`-cycle margin]). Three `@zachfeemster-create` runs (`de0e77f1`, `fc31ad4b`, `ac30573c`) failed `lake build` (`lean-error`, `0` OOM). Validating queue at `2026-12-29T16:45:04Z`: `9ed622a4` (`@hashsmasher420`, `validating`, created `2026-12-29T13:01:15.201Z`), `5cc0f7f8` (`@h0ng95`, `validating`, created `2026-12-29T13:08:40.164Z`) (`9ed622a4` note-claims `24,687 B` pure native via whole-program simulation transfer; `5cc0f7f8` note-claims `28,311 B`, `-3 B` on `627137ff`).

## Edition 030 Update (`9ed622a4` Shatters `< 25,000 B` to `A = 24,687 B`; `5` `lean-error` + `2` Cancelled; `3` Validating)

Promoted `S = 2,753 B` leader [`9ed622a4`](../submissions/9ed622a4.md) (`@hashsmasher420`, official `A = 24,687 B`, `scorePublishedAt` `2026-12-29T21:39:19.615Z`, `-3,627 B` / `-12.81%` vs [`627137ff`](../submissions/627137ff.md)) broke `25,000 B` pure native via whole-program simulation-transfer compilers (submitter-reported: `2,556 B` VM keygen, `15,454 B` `SgReloc` v8 native signer, `6,677 B` `VfReloc` v5 native verifier, `0/1,367` upfront cycles used, genuine `519,076` cycles). Five `@zachfeemster-create` runs (`c13394de`, `cd7f2541`, `f451da98`, `3b829fb5`, `bf8e7df3`) failed `lake build` (`lean-error`, `0` OOM) and two runs (`5cc0f7f8`, `f6c29c28`) were cancelled. Validating queue at `2026-12-29T22:44:58Z`: `3a13d453` (`@stutxo`, `validating`, created `2026-12-29T19:07:45.383Z`), `a55bf8c3` (`@h0ng95`, `validating`, created `2026-12-29T21:41:52.738Z`), `3375e3b0` (`@hashsmasher420`, `validating`, created `2026-12-29T22:20:13.011Z`).
