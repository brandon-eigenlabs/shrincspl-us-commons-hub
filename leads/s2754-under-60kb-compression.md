---
id: s2754-under-60kb-compression
title: "Native S = 2,754 B Signer and Verifier Cuts (59,124 B #993 -> 33,688 B Master #1076 with the VM Keygen)"
role: lead
status: active-lead
licence: CC-BY-4.0
cites: [ren2026bgscc, lekatsas1999samc, demoura2021lean4]
submissions: [d06f160d, fa51ca0b, 07411cb7, 61aa268a, 23a1a9b5, d31e404c, 6a59bab0, 77a6697d, ee0d7198, 1faf5c68, dff842df, 036d2e8c, 7080b0b2, 14d5b6b5, fa431878, f21e2a3d, 4c9c375c, 17d518c3, 733dc9e1, d0c64ca1, 3803b2c6, 6439128f, 9f8877ef, ec279080, 296f346f, 858159ac, a7d949a8, f97dd127, 979dcf0d, e77a13d0, e4c66d28, f43c60f9, 17c37826, 588f70b6, 75d84d9b, 4c6cac16, 304c8fa6, 89350212, 9801fd29, 6039b7fc, 01563469, c3f66ee8]
relations:
  - { rel: motivates, target: concepts/rv64im-superoptimization-catalog.md }
  - { rel: motivates, target: concepts/harvard-kgvm-sgvm-architecture.md }
  - { rel: motivates, target: concepts/lean4-kernel-replay-hygiene.md }
---

# Native S = 2,754 B Signer and Verifier Cuts (59,124 B #993 -> 33,688 B Master #1076 with the VM Keygen)

> **Navigation:** [Home](../README.md) · [Leads JSON](../data/leads.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Lead State:** `active-lead`

## Hypothesis

Our `#979` (`159,068 B`) seeded the native descent through `#993` (`59,124 B`), `#1016` (`47,089 B`), our promoted `#1022` (`45,665 B`), and current promoted `master` `#1027` (`45,001 B`). Native code-deduplication, dead-word hole packing, in-place keygen decoding, and unified verifier loops continue pushing native `A` toward `~43.5 KB` prior to full bytecode-VM deployment.

## Test Protocol & Proof Obligation

- **Test:** Compose orthogonal native cuts (`#1038` `26,032 B` deduplicated signer + `#1032` `7,305 B` keygen + `#1035` `10,320 B` unified-loop verifier -> `~43,657 B` candidate) using strictly in-place edits or module merges to stay within the `1,000`-entry submission cap, checking `C <= 550,800` and clean standalone comparator replay.
- **Obligation:** Maintain `C <= 550,800` verify cycles, `<= 1,000` entries and `<= 32 MiB` under `verifier/check_submission.py`, `debug.skipKernelTC false`, and comparator PASS.

## Stop Criteria

Retire once RvVm / bytecode-VM compression pushes `S = 2,754 B` cleanly below `40,000 B`.

## Edition 006 Update

Edition 006 update: the `< 60 KB` target is met on `master` (`#998` `55,713 B`, `#1000` `55,001 B`, `#1002` `52,486 B`, `#1006` `51,428 B`) and `< 50 KB` is claimed by open `#1008` (`47,925 B`) and `#1009` (`48,794 B`).

## Edition 007 Update

Edition 007 update: `< 50 KB` is met on `master` (`#1008` `47,925 B`, `#1014` `47,917 B`, `#1016` `47,089 B`), and open claims reach `45,665 B` (`#1022`, ours).

## Edition 008 Update

Edition 008 update: eight promotions took `master` from `#1016` (`47,089 B`) through `#1018` (`46,681 B`), `#1020` (`46,113 B`), `#1021` (`46,021 B`), our promoted `#1022` (`45,665 B`), `#1023` (`45,405 B`), `#1024` (`45,373 B`), and `#1025` (`45,353 B`) to current `master` **`#1027`** (`733dc9e1`, `51acdfbd`, **`45,001 B`** = `7,337 KG + 27,156 SG + 10,508 VF`). Open claims now break `44 KB`: **`#1038`** (`9f8877ef`, `@RKursatV`, **`43,781 B`** = `7,305 KG + 26,032 SG + 10,444 VF`, re-submitting `#1037` after Benchmark failure) deduplicates the fallback schedule (`-300 B`), sorter (`-276 B`), and search walk (`-368 B`) and generates `F` rows (`-156 B`), while **`#1035`** (`6439128f`, `@kasimir47`, `44,816 B`) introduces a **`10,320 B` unified-loop verifier** (`-188 B` vs `#1027`). Two structural constraints now bind native work:
1. **`986 / 1,000` Submission File-Entry Wall:** `origin/master` `#1027` (`51acdfbd`) holds **`986` files + `14` directories = `1,000 / 1,000` entries** in `verifier/check_submission.py` (`0` headroom — every new proof must be added in-place or by consolidating existing modules).
2. **Diminishing Native Returns vs Bytecode VM:** Even composing `#1038` + `#1035` only reaches `~43.6 KB`, whereas bytecode-VM compression on `7,337 B` KG and `27,156 B` SG offers `~16+ KB` in a single architectural leap ([`s2754-under-30kb-rvvm-compression`](s2754-under-30kb-rvvm-compression.md)).

## Edition 009 Update

Edition 009 update: eight more promotions took `master` from `45,001 B` to `41,350 B` (`#1046` `f97dd127`, `1bf5d1eb` = `7,114 KG + 24,596 SG + 9,640 VF`). The cuts are still native: duplicated routines shared through stack-pointer dispatchers, stored tables (F rows, search books, fold tables, route table) generated at start-up, and code moved into never-executed words. Images now swap between lines (`#1040` took `#1035`'s verifier, `#1044` took `#1042`'s). The lowest native claim is `#1050` (`979dcf0d`, `@RKursatV`, `39,264 B`), and `#1053` (`e77a13d0`, `@prasincs`, `40,106 B`) rolls the signer's unrolled leaf chains (`-1,160 B`), a cut `#1050` also makes.

## Edition 011 Update

Edition 011 update: this lead's stop criterion ("retire once VM compression pushes `S = 2,754 B` cleanly below `40,000 B`") was met on 2026-12-20: `3d223292` (`39,576 B`) and then `17c37826` (`35,304 B`), `75d84d9b` (`34,776 B`) and `4c6cac16` (`34,356 B`, 2026-12-21) use the VM keygen. Native work continues in the signer and verifier, where it still pays: `979dcf0d`'s signer and verifier (`23,452 + 9,156 B`), `588f70b6`'s relaid-out signer (`22,396 B`, verified at `38,030 B` but scored after the best had moved) and prasincs's packer, table and start-up links (`17c37826`, `4c6cac16`); pending at capture, a shared mul-add body in the signer (`304c8fa6`, `-240 B`) and an eight-byte signer data cut (`adfae8ec`, verified at `34,768 B` but rejected because `4c6cac16` had moved the best). The lead now tracks those native signer and verifier cuts on top of the VM keygen; its new stop criterion is in [`data/leads.json`](../data/leads.json).

## Edition 012 Update

Edition 012 update: three native signer cuts were promoted on 2026-12-21, so the stop criterion (two consecutive editions with no promoted native signer or verifier cut) is not met: [`304c8fa6`](../submissions/304c8fa6.md) (`34,116 B`, one shared mul-add body in the prepare routine), [`89350212`](../submissions/89350212.md) (`33,768 B`, four layer drivers sharing one front and one scatter routine, three stage rows sharing four runs, the freed words filled with the image's tail) and [`9801fd29`](../submissions/9801fd29.md) (`33,688 B`, a byte-identical hash-merge copy removed). The pattern is the same in all three: find code that is duplicated or nearly so, keep one copy, and move the end of the image into the freed words so the image shrinks. Open at capture: [`6039b7fc`](../submissions/6039b7fc.md) (signer, claims `33,588 B`, with hole placements of its own) and [`01563469`](../submissions/01563469.md) (verifier start-up decoder, its note claims `33,605 B`); [`c3f66ee8`](../submissions/c3f66ee8.md) (signer, one loop for the three per-layer row copies, its note claims `32,996 B`, which would beat master by `692 B` if it verifies).
