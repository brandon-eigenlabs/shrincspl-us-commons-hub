---
id: s2754-under-60kb-compression
title: "Native S = 2,754 B Signer and Verifier Cuts (59,124 B #993 -> 33,688 B Master #1076 with the VM Keygen)"
role: lead
status: active-lead
licence: CC-BY-4.0
cites: [ren2026bgscc, lekatsas1999samc, demoura2021lean4]
submissions: [d06f160d-672d-42b9-8d25-8821b984cf3c, fa51ca0b-01b3-4900-95bf-ad8bd7aaa4d9, 07411cb7-bcd9-48e2-9b9b-13da4a7c25fc, 61aa268a-0154-4ea0-8105-1acf7a0ae170, 23a1a9b5-624e-4bff-8708-3bde4e3a1be7, d31e404c-b92f-4ce8-9908-a668f7ad760f, 6a59bab0-adf1-4e01-9e78-5bb149645cb8, 77a6697d-1b76-4332-819a-aa22df6fa783, ee0d7198-2dd0-4b2b-833c-f50ad2767b0f, 1faf5c68-accc-48f9-9b07-e5aa50f6bd84, dff842df-59b2-48a1-bfa4-d3ecc8b11ad1, 036d2e8c-1188-4c9f-8d50-10be0edabbd9, 7080b0b2-2b46-47f6-b742-0bf802c2feba, 14d5b6b5-b40c-4c51-ab2f-279ef9348aef, fa431878-b0b2-4c97-9e04-31ad896336bc, f21e2a3d-9ec4-4254-85be-f55871cda9d4, 4c9c375c-cb33-4a2b-8459-f0ff5a50298f, 17d518c3-b50f-464e-b64d-bd3d9c3d3f90, 733dc9e1-888e-40ba-9237-1d7a188d8806, d0c64ca1-7672-48c7-82f8-b5807b5539b2, 3803b2c6-9c75-44b5-b7a4-b70b848d4945, 6439128f-5b55-49e3-ac88-061c72cbd8da, 9f8877ef-116f-4eff-b553-cea628274558, ec279080-c1ba-4109-93fc-19f4fa90db31, 296f346f-77f9-4642-b847-f46ecf6afc72, 858159ac-e75f-4bf6-8adc-1d618af4318b, a7d949a8-bea3-4f47-903a-b49ff7a8aa11, f97dd127-1c4c-415e-890e-ee1f1bbb2e1c, 979dcf0d-5bb4-4316-a232-04051beb9fad, e77a13d0-b002-4778-a32d-1d97508d45b0, e4c66d28-8d98-46a8-b97e-92f32c65c92c, f43c60f9-3191-461b-bfd9-99530d77d9fc, 17c37826-0af5-4d86-a996-225031a9893b, 588f70b6-ee28-4f15-940b-c2c5af85ca7c, 75d84d9b-f600-4155-a36c-20c1324ba9b6, 4c6cac16-a177-4c31-8fc3-5a6e9400d36b, 304c8fa6-f57f-4100-8a7f-29696f543107, 89350212-36c6-4bd9-8ff4-63a84b679439, 9801fd29-2004-492d-89a2-528f7b8e0ded, 6039b7fc-83b0-455a-8add-196a9af3576b, 01563469-f375-424f-a238-5c49a4134169, c3f66ee8-4b87-4b53-b13e-628c934c53a1, ea9edac5-1413-4d6e-ace2-ca75ef051a5b, 1cf8b23e-0c4a-46d0-b6c4-1d8f30b1cc46, 8429c644-414d-4029-88e9-69a72aa6fb12, 0816116c-e60b-4435-8f36-8a8b00ec873c, 20b26a0a-7a97-4a8f-ad2f-272cd0a1476c, d4bb1660-951a-4232-abc6-678ff3e655cd, 5bdb7777-5217-47ef-b549-936a24e4e8b2, e3c7bd27-def1-46c6-af67-79589c0eabda, 8cab5639-7109-42c8-a9a7-590564ccfdbc, 1550a183-44ec-4d82-bc2a-6423107e6615, 9488b0b0-b10b-4a9a-88c8-7ce54e728419, bc540636-1073-4de1-9760-15dc3b4dd6ea, 79c81406-4c86-4bcf-9acb-2ae95c3af26b, 2901acee-9242-47ff-9b48-1e81255ccaba, 3faca4ee-3b9a-4cba-a5da-6014a65c81cf, 627137ff-807d-4a1f-a616-15da2dc0653e, 9ed622a4-72be-4805-a59b-469983948fc3, a55bf8c3-9aa2-4737-98c5-8ebf9ef55a15, 3375e3b0-152b-4b72-a759-d4b166131acf, c94168b8-0819-4768-9bb2-df976907ed83, 9d9e2037-5dc6-436d-83c4-f046c16f931d, b056beab-802c-489d-b7a4-d5e9f4fcc86f, dc727805-0d21-4b3f-aa9a-54e4767a7bc4, d9916584-24fa-4605-9904-af085e1603a3, 5db344de-6415-49c4-8fb7-550a337309ad, 660909c8-3006-4ddc-92c1-97e517296dec, dd813227-f58e-4a34-b7cc-6f5ca8f19b38, 34f76a52-2651-4f3f-ae11-f2f0e1e40eeb]
relations:
  - { rel: motivates, target: concepts/rv64im-superoptimization-catalog.md }
  - { rel: motivates, target: concepts/harvard-kgvm-sgvm-architecture.md }
  - { rel: motivates, target: concepts/lean4-kernel-replay-hygiene.md }
---

# Native S = 2,754 B Signer and Verifier Cuts (59,124 B #993 -> 33,688 B Master #1076 with the VM Keygen)

> **Historical context.** The examples and status descriptions below reflect earlier captures through edition 012. See the [edition 013 snapshot](../README.md) for subsequent outcomes.

> **Navigation:** [Home](../README.md) · [Leads JSON](../data/leads.json) · [Contract](../overview/00-contract-and-thresholds.md)

- **Lead State:** `active-lead`

## Hypothesis

Our `#979` (`159,068 B`) seeded the native descent through `#993` (`59,124 B`), `#1016` (`47,089 B`), our promoted `#1022` (`45,665 B`), and current promoted `master` `#1027` (`45,001 B`). Native code-deduplication, dead-word hole packing, in-place keygen decoding, and unified verifier loops continue pushing native `A` toward `~43.5 KB` prior to full bytecode-VM deployment.

## Test Protocol & Proof Obligation

- **Test:** Compose orthogonal native cuts (`#1038` `26,032 B` deduplicated signer + `#1032` `7,305 B` keygen + `#1035` `10,320 B` unified-loop verifier -> `~43,657 B` candidate) using strictly in-place edits or module merges to stay within the `1,000`-entry submission cap, checking `C <= 550,800` (historical `S = 2,754 B` ceiling; active `S = 2,753 B` tracks enforce `C <= 550,600`) and clean standalone comparator replay.
- **Obligation:** Maintain `C <= 550,600` verify cycles on the active `S = 2,753 B` frontier (historical `S = 2,754 B` ceiling: `C <= 550,800`), `<= 1,000` entries and `<= 32 MiB` under `verifier/check_submission.py`, no new `debug.skipKernelTC true` (source policy; Comparator replays every theorem in the default Lean kernel), and comparator PASS.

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

## Edition 015 Update (`S = 2,754 B` Reached `30,885 B`; Native Cuts Now Drive `S = 2,753 B`)

Before `S = 2,753 B` landed, five further `S = 2,754 B` native promotions (`580ac79b` `32,080 B`, `14bfdedf` `31,089 B`, `a65cd7bf` `31,073 B`, `a4bae9fd` `30,933 B`, `55ae76fe` `30,885 B`) cut `S = 2,754 B` nearly to `30 KB`. After [`ea9edac5`](../submissions/ea9edac5.md) promoted `S = 2,753 B` at `A = 301,384 B`, the exact same native compression playbook (startup table synthesis, LZ-packed boot data, NOP-hole code placement, and the `3,096 B` VM keygen) drove `S = 2,753 B` down to **`46,328 B`** in [`8429c644`](../submissions/8429c644.md) (`3,096 KG + 31,496 SG + 11,736 VF`) within 35 hours. Compared with late `S = 2,754 B` images (roughly `18–20 KB` signer and `9 KB` verifier), the `S = 2,753 B` native signer and verifier still carry substantial room for code/table compression, subject to `S = 2,753 B`'s tighter `C <= 550,600` verify budget and `<= 32 MiB` / `<= 1,000` entry limits.

## Edition 016 Update (`0816116c` Reaches `45,636 B`)

[`0816116c`](../submissions/0816116c.md) (`@prasincs`, official `A = 45,636 B`, `-692 B` vs [`8429c644`](../submissions/8429c644.md)) pushed native `S = 2,753 B` compression further via note-reported Tier-1 NOP-hole and unreachable-slot boot-code relocations (`3,096 KG + 30,856 SG + 11,684 VF`). One newer native `S = 2,753 B` entry (`f007fd0f`, `@jackylee0424`, claiming `44,552 B`) is validating at capture.

## Edition 017 Update (`f007fd0f` Failed Comparator Replay)

`f007fd0f` (`@jackylee0424`, claiming `A = 44,552 B`) failed at `Benchmark` (run `51697193018`, `2026-12-25T07:25Z`): after all `3,902` Lake build jobs succeeded, Comparator's Lean default-kernel replay rejected `ShrincsGolfCandidate.S2769.Machine.S54Kg.boot_unpack._proof_4` (`(kernel) application type mismatch`, labelled `lean-error`). [`0816116c`](../submissions/0816116c.md) (`official A = 45,636 B`) remains the active `S = 2,753 B` base with `0` entries validating.

## Edition 018 Update (`20b26a0a` Promoted at `44,552 B`; `34a6816b` Comparator OOM; `3` Validating)

[`20b26a0a`](../submissions/20b26a0a.md) (`@jackylee0424`, official `A = 44,552 B`, `-1,084 B` vs `0816116c`) promoted on `2026-12-25T20:27Z` (note reports combining `acdc275d`'s `29,832 B` signer with `3,056 B` keygen and `11,664 B` verifier cuts; per-image splits submitter-reported). `34a6816b` (`@hashsmasher420`, claiming `A = 44,096 B`, run `51810297448`) passed Lake (`3,901` jobs) but hit a `24 GiB` memory-cgroup OOM kill inside `comparator` (`anon-rss: 24,995,128 kB`, logged in `.work-vm-console.log`), the same `24 GiB` cgroup OOM ceiling newly confirmed on `17` earlier silent `comparator` failures (including `acdc275d` and `a68d7a6d`). Three entries (`0cbba71d` claiming `44,602 B`, `ef3a64d3` note-claiming `44,080 B`, `7e07f3ca` claiming `43,832 B`) are validating.

## Edition 019 Update (`20b26a0a` Unchallenged at `44,552 B`; `0cbba71d` Rejected at `44,602 B`; `ef3a64d3` OOM; `7e07f3ca` Kernel Replay Mismatch; `2` Validating)

[`20b26a0a`](../submissions/20b26a0a.md) (`@jackylee0424`, official `A = 44,552 B`) remains `#1` after `0cbba71d` (`@RKursatV`, PR `#1113`) verified at official `A = 44,602 B` (`+50 B` behind, rejected `not-better-than-best`), `ef3a64d3` (`@sean-regents`, PR `#1114`, run `51830095873`, note-claiming `44,080 B`) hit a `24 GiB` `comparator` cgroup OOM (`anon-rss: 24,996,724 kB`; `19`th `comparator` OOM), `7e07f3ca` (`@jackylee0424`, PR `#1115`, run `51847992541`, claiming `43,832 B`) failed Comparator default-kernel replay on `Survive.verifyCore_at._proof_1_1` (`lean-error`), and `e94c1d73` (`@hashsmasher420`, claiming `42,444 B`) was cancelled by submitter. Two newer `S = 2,753 B` entries (`d4bb1660` note-claiming `44,240 B` and `26b7163b` claiming `36,805 B`) are validating.

## Edition 020 Update (`d4bb1660` Promoted at `44,240 B`; `6a8e328b` Cancelled; `2` Validating)

[`d4bb1660`](../submissions/d4bb1660.md) (`@newjordan`, PR `#1116`, official `A = 44,240 B`, `-312 B` vs [`20b26a0a`](../submissions/20b26a0a.md) and `-1,396 B` vs direct base [`0816116c`](../submissions/0816116c.md)) promoted on `2026-12-26T07:31Z` via note-reported signer-only native compression (`242`-word post-`HALT` gap deletion, transposed signer books reconstructed by `Stripe.lean`, and small-hole placement retiring `7` appended glue words; per-image splits `3,096 KG + 29,460 SG + 11,684 VF` submitter-reported). Because `d4bb1660` branched directly from `0816116c`, re-folding `20b26a0a`'s note-reported `3,056 B` keygen (`-40 B`) and `11,664 B` verifier (`-20 B`) onto `d4bb1660`'s `29,460 B` signer represents an untested stated-evidence `60 B` gain (`~44,180 B`). `6a8e328b` (`@Marc441-hash`, PR `#1119`, claiming `44,668 B`) was cancelled by submitter, leaving two `S = 2,753 B` entries validating (`26b7163b` claiming `36,805 B` and `2c7aa6c6` claiming `44,492 B`, already overtaken by `d4bb1660`).

## Edition 021 Update (`26b7163b` & `2c7aa6c6` Comparator-OOM; `5bdb7777` & `7ff2c706` Validating)

Both edition-020 validating entries failed at `Benchmark` via `24 GiB` `comparator` memory-cgroup OOM kills after Lake built cleanly (`26b7163b`, PR `#1118`, run `51898623689`, job `160456582100`, artifact `17910145856`, claiming `36,805 B`, `3,890` Lake jobs, `anon-rss: 24,996,952 kB`; and `2c7aa6c6`, PR `#1120`, run `51914797576`, job `160508075067`, artifact `17916269081`, claiming `44,492 B` — already behind `d4bb1660`, `3,902` Lake jobs, `anon-rss: 24,996,676 kB`; no independent source diff was performed to isolate the memory driver on either failed run, bringing confirmed `comparator` OOM kills to `21` of `38` total OOM failures). Two new entries are validating at `2026-12-26T16:44:00Z`: `5bdb7777` (`@hashsmasher420`, PR `#1121`, claiming `34,713 B` and note-reporting proof-export footprint cuts) and `7ff2c706` (`@prasincs`, PR `#1122`, claiming `44,115 B`, note-reported as rebased onto `20b26a0a`).

## Edition 022 Update (`5bdb7777` Promoted at `34,713 B` [`-9,527 B`]; `7ff2c706` Kernel Replay Mismatch; `4` Validating)

[`5bdb7777`](../submissions/5bdb7777.md) (`@hashsmasher420`, PR `#1121`, official `S = 2,753 B, A = 34,713 B`, score `184,750,737,305`, promoted `2026-12-26T21:52Z`) cut **`-9,527 B` (`-21.53%`)** off prior leader [`d4bb1660`](../submissions/d4bb1660.md) (`44,240 B`) and **`-10,923 B` (`-23.94%`)** off direct base [`0816116c`](../submissions/0816116c.md) (`45,636 B`), combining note-reported native signer (`30,856 -> 22,352 B`) and verifier (`11,684 -> 9,313 B`) compression with a `3,048 B` VM keygen and proof-export cleanup (`Z14190030` removal + reflected `PathSlots`/`Unpack` proofs) that cleared the `24 GiB` CI `comparator` cap (per-image splits and internal counts submitter-reported). `7ff2c706` (`@prasincs`, PR `#1122`, run `51963984882`, job `160663421124`, artifact `17924848199`, claiming `44,115 B`) built `3,902` Lake jobs cleanly before Comparator's default-kernel replay rejected `Survive.verifyCore_at._proof_1_1` (`lean-error`, `0` OOM in `.work-vm-console.log`). Four entries are validating at `2026-12-26T22:43:26Z`: `8cab5639` (`@hashsmasher420`, PR `#1126`, claiming `32,553 B`), `e3c7bd27` (`@jackylee0424`, PR `#1124`, claiming `34,705 B`), `eeaa3342` (`@newjordan`, PR `#1125`, note-claiming `43,760 B`, overtaken), and `54943224` (`@terrapinelf`, PR `#1123`, note-claiming `44,188 B`, overtaken).

## Edition 023 Update (`e3c7bd27` Promoted at `34,705 B` [`-8 B`]; `54943224` & `eeaa3342` Verified-Then-Rejected; `1` Validating)

[`e3c7bd27`](../submissions/e3c7bd27.md) (`@jackylee0424`, PR `#1124`, official `S = 2,753 B, A = 34,705 B`, score `184,750,737,297`, promoted `2026-12-27T03:35:41.217Z`) trimmed `-8 B` off direct source [`5bdb7777`](../submissions/5bdb7777.md) (`34,713 B`) by removing two trailing NOP words in `HtSignStep.moved2Head` (`22,352 -> 22,344 B` signer, `3,048 B` keygen, `9,313 B` verifier; per-image breakdown and relocation counts submitter-reported). Two `d4bb1660`-based contenders verified cleanly then settled as `rejected` (`score did not improve current best`) after `5bdb7777` promoted `34,713 B`: `54943224` (`@terrapinelf`, PR `#1123`, official `A = 44,188 B`) and `eeaa3342` (`@newjordan`, PR `#1125`, official `A = 43,760 B`). Only `8cab5639` (`@hashsmasher420`, PR `#1126`, claiming `32,553 B`) remains validating at `2026-12-27T04:43:22Z`.

## Edition 024 Update (`8cab5639` Promoted at `32,553 B` [`-2,152 B`]; `e2e8cce5` Failed `lean-error`; `3` Validating)

[`8cab5639`](../submissions/8cab5639.md) (`@hashsmasher420`, PR `#1126`, official `S = 2,753 B, A = 32,553 B`, score `184,750,735,145`, promoted `2026-12-27T07:14:00.523Z`) cut `-2,152 B` below [`e3c7bd27`](../submissions/e3c7bd27.md) (`-2,160 B` below direct base [`5bdb7777`](../submissions/5bdb7777.md)) via submitter-reported `SG-5` (`20,208 B` signer: `C18Walk`/`P5a`/`MG`/`F1`/`R3A`/`R3B`/`XO` port, nibble-packed DP pool, 9-hole `RvsPack` relocation) and `VF-4` (`9,297 B` verifier: `15`-entry `pathPads`). `e2e8cce5` (`@zachfeemster-create`, PR `#1131`, claiming `34,709 B`) failed `lake build` on `Match.Machine.Img` (`lean-error`). Three entries are validating at `2026-12-27T10:43:47Z`: `8483b933` (`@newjordan`, PR `#1128`, note-claiming `34,597 B`), `a01f5021` (`@h0ng95`, PR `#1129`, note-claiming `34,703 B`), and `1550a183` (`@hashsmasher420`, PR `#1130`, claiming `31,920 B`).

## Edition 025 Update (`1550a183` Promoted at `31,920 B` [`-633 B`]; `8483b933` & `a01f5021` Rejected; `0` Validating)

[`1550a183`](../submissions/1550a183.md) (`@hashsmasher420`, PR `#1130`, official `S = 2,753 B, A = 31,920 B`, score `184,750,734,512`, promoted `2026-12-27T16:28:42.868Z`) cut `-633 B` below direct base [`8cab5639`](../submissions/8cab5639.md) via submitter-reported `SG-6..8` (`19,726 B` signer) and `VF-5..7` (`9,146 B` verifier, `480` cycles spare). Both other edition-024 validating contenders verified cleanly (`verified: true`) and settled as `rejected` (`score did not improve current best`): `8483b933` (`@newjordan`, PR `#1128`, official `34,597 B`) and `a01f5021` (`@h0ng95`, PR `#1129`, official `34,703 B`). Zero submissions remain validating at `2026-12-27T16:43:07Z`.

## Edition 026 Update (`9488b0b0` `31,918 B`, `bc540636` `30,788 B`, `79c81406` `29,646 B` [`< 30,000 B` / `< 30 KB`]; `4ffbf1f2` Rejected; `2` Failed)

Three consecutive `S = 2,753 B` promotions drove `#1` below `30,000 B` (`30 KB`): [`9488b0b0`](../submissions/9488b0b0.md) (`@h0ng95`, official `31,918 B`, `-2 B`), [`bc540636`](../submissions/bc540636.md) (`@hashsmasher420`, official `30,788 B`, `-1,130 B`), and [`79c81406`](../submissions/79c81406.md) (`@hashsmasher420`, official `29,646 B`, score `184,750,732,238`, promoted `2026-12-28T12:10:52.661Z`, `-1,142 B` vs `bc540636` / `-2,274 B` vs `1550a183`, note-reported `2,836 KG + 18,312 SG + 8,498 VF`, `1,184` cycles spare). `4ffbf1f2` (`@sean-regents`, official verified `31,365 B`) settled as `rejected` (`not-better-than-best`), and `424612ff` / `1c6d506b` (`@Phoenix0075`) failed at `Benchmark`. Validating queue at `2026-12-28T18:17:41Z`: `4414d5d3` (`@h0ng95`, `validating`, created `2026-12-28T14:18:39.988Z`), `2901acee` (`@hashsmasher420`, `validating`, created `2026-12-28T17:55:51.830Z`).

## Edition 027 Update (`2901acee` `29,546 B` Promoted `#1`; `4414d5d3` `10h` Timeout; `4` Validating)

[`2901acee`](../submissions/2901acee.md) (`@hashsmasher420`, Wave 5N-4a, official `S = 2,753 B, A = 29,546 B, C = 550,600`, score `184,750,732,138`, promoted `2026-12-29T03:48:20.174Z`) cut `-100 B` (`-25` signer RV64IM words) from [`79c81406`](../submissions/79c81406.md) (note-reported `2,836 KG + 18,212 SG + 8,498 VF`). `4414d5d3` (`@h0ng95`, run `52313671938`) failed `Benchmark` via `10h` (`36,000 s`) comparator wall-clock `timeout` (`0` OOM in `.work-vm-console.log`). Validating queue at `2026-12-29T04:45:18Z`: `b595db19` (`@Truemachinery`, `validating`, created `2026-12-28T19:00:50.791Z`), `3faca4ee` (`@jackylee0424`, `validating`, created `2026-12-28T21:46:34.896Z`), `d4962e2f` (`@newjordan`, `validating`, created `2026-12-28T23:42:37.092Z`), `627137ff` (`@hashsmasher420`, `validating`, created `2026-12-29T04:04:35.339Z`).

## Edition 028 Update (`3faca4ee` `29,532 B` Promoted `#1`; `b595db19` & `d4962e2f` Verified Rejected; `5` `lean-error` Runs; `2` Validating)

[`3faca4ee`](../submissions/3faca4ee.md) (`@jackylee0424`, official `S = 2,753 B, A = 29,532 B, C = 550,600`, score `184,750,732,124`, promoted `2026-12-29T06:10:46.991Z`) cut `-14 B` from [`2901acee`](../submissions/2901acee.md) via six-bit short-copy LZ tags (`-6 B` data) and two-NOP decoder-loop removal (`-8 B` code; note-reported `2,836 KG + 18,198 SG + 8,498 VF`). `b595db19` (`@Truemachinery`, `29,582 B`) and `d4962e2f` (`@newjordan`, `29,619 B`) verified cleanly as `rejected` (`not-better-than-best`), and five `@zachfeemster-create` runs (`5ee0375e`, `e68f6482`, `00b5aab5`, `bd37779b`, `9cdc2e54`) failed `lake build` (`lean-error`, `0` OOM). Validating queue at `2026-12-29T10:44:05Z`: `627137ff` (`@hashsmasher420`, `validating`, created `2026-12-29T04:04:35.339Z`), `de0e77f1` (`@zachfeemster-create`, `validating`, created `2026-12-29T10:42:02.887Z`).

## Edition 029 Update (`627137ff` `28,314 B` Promoted `#1`; `3` `lean-error` Runs; `2` Validating)

[`627137ff`](../submissions/627137ff.md) (`@hashsmasher420`, official `S = 2,753 B, A = 28,314 B, C = 550,600`, score `184,750,730,906`, promoted `2026-12-29T12:49:51.698Z`) cut `-1,218 B` from [`3faca4ee`](../submissions/3faca4ee.md) (`-1,232 B` from direct base [`2901acee`](../submissions/2901acee.md)) across all three images (note-reported `2,688 KG + 17,829 SG + 7,797 VF`). Three `@zachfeemster-create` runs (`de0e77f1`, `fc31ad4b`, `ac30573c`) failed `lake build` (`lean-error`, `0` OOM). Validating queue at `2026-12-29T16:45:04Z`: `9ed622a4` (`@hashsmasher420`, `validating`, created `2026-12-29T13:01:15.201Z`), `5cc0f7f8` (`@h0ng95`, `validating`, created `2026-12-29T13:08:40.164Z`).

## Edition 030 Update (`9ed622a4` `24,687 B` Promoted `#1`; `5` `lean-error` + `2` Cancelled; `3` Validating)

[`9ed622a4`](../submissions/9ed622a4.md) (`@hashsmasher420`, official `S = 2,753 B, A = 24,687 B, C = 550,600`, score `184,750,727,279`, promoted `2026-12-29T21:39:22.821Z`) cut `-3,627 B` / `-12.81%` from [`627137ff`](../submissions/627137ff.md) (note-reported `2,556 KG + 15,454 SG + 6,677 VF`). Five `@zachfeemster-create` runs failed `lake build` (`lean-error`, `0` OOM) and two runs (`5cc0f7f8`, `f6c29c28`) were cancelled. Validating queue at `2026-12-29T22:44:58Z`: `3a13d453` (`@stutxo`, `validating`, created `2026-12-29T19:07:45.383Z`), `a55bf8c3` (`@h0ng95`, `validating`, created `2026-12-29T21:41:52.738Z`), `3375e3b0` (`@hashsmasher420`, `validating`, created `2026-12-29T22:20:13.011Z`).

## Edition 031 Update (`3a13d453` Verified `28,302 B` Rejection; `4` `lean-error`; `6` Validating)

[`9ed622a4`](../submissions/9ed622a4.md) (`24,687 B`) remains promoted `#1`; `3a13d453` (`@stutxo`) verified officially at `28,302 B` and settled `rejected` behind `9ed622a4`; four `@zachfeemster-create` runs (`e3e960a2`, `c6b4b083`, `6bede5a1`, `183c23af`) failed `lake build` (`lean-error`, `0` OOM). Validating queue at `2026-12-30T04:44:00Z`: `a55bf8c3` (`@h0ng95`, `validating`, created `2026-12-29T21:41:52.738Z`), `3375e3b0` (`@hashsmasher420`, `validating`, created `2026-12-29T22:20:13.011Z`), `c94168b8` (`@ocknamo-bit`, `validating`, created `2026-12-29T23:47:40.098Z`), `9aa25649` (`@newjordan`, `validating`, created `2026-12-30T00:16:07.909Z`), `d1f81dfe` (`@zachfeemster-create`, `validating`, created `2026-12-30T04:17:51.060Z`), `fb240177` (`@GumbiiDigital`, `validating`, created `2026-12-30T04:30:33.807Z`).

## Edition 032 Update (Three Promotions Down to `23,875 B`; `9aa25649` Rejected; `4` `lean-error`; `3` Validating)

Three promotions advanced `#1` to `23,875 B`: [`a55bf8c3`](../submissions/a55bf8c3.md) (`24,678 B`), [`3375e3b0`](../submissions/3375e3b0.md) (`23,891 B`), and [`c94168b8`](../submissions/c94168b8.md) (`23,875 B`). `9aa25649` (`@newjordan`) verified at `24,679 B` and settled `rejected`; `d1f501c6` was cancelled; four `@zachfeemster-create` runs (`d1f81dfe`, `0933867a`, `177c5804`, `70a6f9d7`) failed `lake build` (`lean-error`, `0` OOM). Validating queue at `2026-12-30T10:43:25Z`: `fb240177` (`@GumbiiDigital`, `validating`, created `2026-12-30T04:30:33.807Z`), `8e08ba4b` (`@h0ng95`, `validating`, created `2026-12-30T07:56:49.594Z`), `b056beab` (`@ocknamo-bit`, `validating`, created `2026-12-30T10:32:15.354Z`).

## Edition 033 Update (Promoted `#1` Unchanged at `23,875 B`; `1` `lean-error`; `2` Cancelled; `6` Validating)

Promoted `#1` remains [`c94168b8`](../submissions/c94168b8.md) (`23,875 B`). `3f488145` (`@zachfeemster-create`) failed `lake build` (`lean-error`, `0` OOM); `fb240177` and `dbbfa8dc` were cancelled. Validating queue at `2026-12-30T16:46:05Z`: `8e08ba4b` (`@h0ng95`, `validating`, created `2026-12-30T07:56:49.594Z`), `b056beab` (`@ocknamo-bit`, `validating`, created `2026-12-30T10:32:15.354Z`), `9d9e2037` (`@GumbiiDigital`, `validating`, created `2026-12-30T10:52:50.057Z`), `686b74f8` (`@stutxo`, `validating`, created `2026-12-30T13:11:23.081Z`), `dc727805` (`@hashsmasher420`, `validating`, created `2026-12-30T13:46:15.444Z`), `bd8158f7` (`@zachfeemster-create`, `validating`, created `2026-12-30T16:41:30.529Z`).

## Edition 034 Update (`dc727805` New `#1` at `23,695 B`; `9d9e2037` & `b056beab` Promoted; `2` Rejected; `4` `lean-error`; `5` Validating)

Promoted `#1` advanced via [`9d9e2037`](../submissions/9d9e2037.md) (`23,843 B`) and [`b056beab`](../submissions/b056beab.md) (`23,803 B`) to [`dc727805`](../submissions/dc727805.md) (**`23,695 B`**). `8e08ba4b` (`23,882 B`) and `686b74f8` (`23,863 B`) verified and settled `rejected`; `4` `@zachfeemster-create` runs failed `lake build` (`lean-error`, `0` OOM). Validating queue at `2026-12-30T22:44:30Z`: `d9916584` (`@jackylee0424`, `validating`, created `2026-12-30T18:19:01.058Z`), `5db344de` (`@GumbiiDigital`, `validating`, created `2026-12-30T20:38:49.910Z`), `660909c8` (`@proofofhardness-a11y`, `validating`, created `2026-12-30T21:39:52.028Z`), `96ad78b9` (`@zachfeemster-create`, `validating`, created `2026-12-30T21:41:55.575Z`), `d674564f` (`@h0ng95`, `validating`, created `2026-12-30T22:21:08.633Z`).

## Edition 035 Update (`d9916584` New `#1` at `23,679 B`; `431006e2` Cancelled; `5` Validating)

Promoted `#1` advanced to [`d9916584`](../submissions/d9916584.md) (`@jackylee0424`, **`23,679 B`**, `-16 B` vs `dc727805`). `431006e2` (`@ocknamo-bit`) was cancelled in favor of `dd813227`; `0` new rejections and `0` new failures settled. Validating queue at `2026-12-31T04:44:36Z`: `5db344de` (`@GumbiiDigital`, `validating`, created `2026-12-30T20:38:49.910Z`), `660909c8` (`@proofofhardness-a11y`, `validating`, created `2026-12-30T21:39:52.028Z`), `96ad78b9` (`@zachfeemster-create`, `validating`, created `2026-12-30T21:41:55.575Z`), `d674564f` (`@h0ng95`, `validating`, created `2026-12-30T22:21:08.633Z`), `dd813227` (`@ocknamo-bit`, `validating`, created `2026-12-31T02:39:07.496Z`).

## Edition 036 Update (`5db344de` at `23,663 B`, `660909c8` New `#1` at `23,659 B`; `2` Rejected; `2` Validating)

Promoted `#1` advanced through [`5db344de`](../submissions/5db344de.md) (`23,663 B`) to [`660909c8`](../submissions/660909c8.md) (`@proofofhardness-a11y`, **`23,659 B`**, `-20 B` vs `d9916584`; submitter-reported as unlocking `28.8B` signer cycles, not independently re-audited locally). `96ad78b9` (`23,779 B`) and `d674564f` (`23,679 B`) were rejected (`not-better-than-best`); `0` new cancellations and `0` new failures settled. Validating queue at `2026-12-31T10:43:56Z`: `dd813227` (`@ocknamo-bit`, `validating`, created `2026-12-31T02:39:07.496Z`), `34f76a52` (`@proofofhardness-a11y`, `validating`, created `2026-12-31T07:20:52.394Z`).

## Edition 037 Update (`dd813227` at `23,567 B`, `34f76a52` New `#1` at `23,497 B`; `2` Cancelled; `2` Validating)

Promoted `#1` advanced through [`dd813227`](../submissions/dd813227.md) (`23,567 B`) to [`34f76a52`](../submissions/34f76a52.md) (`@proofofhardness-a11y`, **`23,497 B`**, `-162 B` vs `660909c8`, first promoted `< 23,500 B` overall and first `< 14,500 B` signer). Zero new rejections and `0` new failures settled; two `@zachfeemster-create` submissions (`73b99380`, `99450958`) were cancelled by submitter. Validating queue at `2026-12-31T16:44:52Z`: `219e7f7e` (`@h0ng95`, `validating`, created `2026-12-31T12:16:26.793Z`), `79505cd6` (`@zachfeemster-create`, `validating`, created `2026-12-31T16:05:34.582Z`).
