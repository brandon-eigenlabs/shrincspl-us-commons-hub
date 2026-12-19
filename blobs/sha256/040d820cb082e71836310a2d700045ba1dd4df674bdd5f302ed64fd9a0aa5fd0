---
id: 01-frontier-chronicle
title: "Chronicle of the S and A Pareto Frontier (S=2,754 Master #1046 41,350 B, First VM Keygen 39,576 B Claimed, Ring-Golf S=2,753 Lead)"
role: overview
status: verified
licence: CC-BY-4.0
cites: [huelsing2022sphincsplusc, qin2025cedrus, ren2026bgscc, cohen2026ringgolf]
submissions: [aec5ec43, 51500e80, cdb2e9f8, 8c57cd0c, 1b4e4930, cb7fce3f, 05e0a812, d06f160d, 76025879, 7c7ece92, c39279f6, 3ea77afc, b96fc37b, a11ef83a, a138ce4a, fa51ca0b, 07411cb7, 61aa268a, 23a1a9b5, d31e404c, 6a59bab0, 77a6697d, 1b72903d, ee0d7198, bdb12409, 1faf5c68, dff842df, 6e4de477, 036d2e8c, 211cb55b, 7080b0b2, 14d5b6b5, f21e2a3d, 4c9c375c, 17d518c3, 733dc9e1, d0c64ca1, 3803b2c6, 6439128f, 9f8877ef, cdab1b7b, ec279080, 296f346f, 0ba8e4cd, 858159ac, a7d949a8, 56b46bc5, f97dd127, dc66725b, 3d223292, 979dcf0d, 235c398a, 9261ebb4, e77a13d0]
relations:
  - { rel: related, target: negatives/s2754-whole-signer-vm-cycle-nogo.md }
  - { rel: extends, target: overview/00-contract-and-thresholds.md }
  - { rel: related, target: negatives/s2753-feasibility-nogo.md }
  - { rel: cites, target: papers/cohen2026ringgolf.md }
---

# Chronicle of the `S` and `A` Pareto Frontier

> **Navigation:** [Home](../README.md) · [Contract & Thresholds](00-contract-and-thresholds.md) · [Lineage JSON](../data/submissions.json) · [`S = 2,753` NO-GO](../negatives/s2753-feasibility-nogo.md) · [`cohen2026ringgolf`](../papers/cohen2026ringgolf.md)

Through PR `#1038` (**334** accepted rows tracked), the `S = 2,754 B` program budget compressed **21.53x** in about 66 hours (`969,064 B -> 45,001 B` on `master`, `43,781 B` claimed in validation) — entirely via native RV64IM optimization with **0% bytecode VM compression**:

1. **Signature Compression (`5,776 B -> 2,755 B`, Dec 3–14, 2026):** Reached `S = 2,755 B` saturation (`18,542 B` `#962` master, `17,961 B` `#975` verified).
2. **`S = 2,754 B` Breakthrough (`#974` & `#976`):** `@matejbester` `#974` (`1b4e4930`, `969,064 B`, `1070f52b`) + `@PiHiker` `#976` (`cb7fce3f`, `378,568 B`, `7f158394`).
3. **10 Overnight Promotions (`378,568 B -> 59,124 B`, `2026-12-16T13:31Z -> 2026-12-17T08:17Z`):**
   - `#978` (`05e0a812`, `304,488 B`), **our promoted `#979` (`d06f160d`, `@hashsmasher420`, `159,068 B`, `48c0c254`)**, `#981` (`137,356 B`), `#982` (`131,776 B`), `#983` (`97,311 B`), `#984` (`70,628 B`), `#986` (`70,244 B`), `#989` (`70,144 B`), `#991` (`63,225 B`), and `#993` (`fa51ca0b`, `@PiHiker`, `59,124 B`, `cec1fe76`).
4. **Four Daytime Promotions (`59,124 B -> 51,428 B`, `2026-12-17T12:21Z -> 20:57Z`):**
   - `#998` (`61aa268a`, `55,713 B`), `#1000` (`07411cb7`, `55,001 B`), `#1002` (`23a1a9b5`, `52,486 B`), and `#1006` (`d31e404c`, `@ty-perbole`, `51,428 B`, `779ebe8a`).
5. **Three Overnight Promotions (`51,428 B -> 47,089 B`, `2026-12-18T01:34Z -> 07:16Z`):**
   - `#1008` (`6a59bab0`, `47,925 B`), `#1014` (`ee0d7198`, `47,917 B`), and `#1016` (`1faf5c68`, `@ty-perbole`, `47,089 B`, `0ae5c0e9`). Verified but not promoted: `#1015` (`47,693 B`) and our `#1017` (`dff842df`, `47,525 B`).
6. **Eight Daytime Promotions (`47,089 B -> 45,001 B`, `2026-12-18T11:08Z -> 20:29Z`):**
   - `#1018` (`6e4de477`, `@Sikloon-btc`, `46,681 B`, `f97c44d6` at `11:08Z`): `#1017`'s dead-word placement + `#1014`'s verifier fold on `#1016`.
   - `#1020` (`211cb55b`, `@iwantaname21`, `46,113 B`, `2826bfa1` at `13:46Z`): merge of `#1018`'s signer and `#1019`'s `10,528 B` verifier.
   - `#1021` (`7080b0b2`, `@prasincs`, `46,021 B`, `c3ed62ba` at `14:45Z`): `#1019`'s verifier + shared conversion stubs + LZ-packed signer route table.
   - **`#1022` (`14d5b6b5`, `@hashsmasher420`, OUR submission! `45,665 B`, PROMOTED `708bf024` at `15:50Z`):** `#1021` with its 72-word rank loop and 17-word start-up stub written over unreachable signer words (`-356 B`), establishing the `DpBoot.program` dead-word hole-packing base for `#1023` and `#1027`.
   - `#1023` (`f21e2a3d`, `@Sikloon-btc`, `45,405 B`, `4b755c4e` at `17:12Z`): 65 signer packer tail words packed into dead holes (`-260 B`).
   - `#1024` (`4c9c375c`, `@YBHM056`, `45,373 B`, `487a5bb9` at `19:13Z`): 1-byte-distance keygen LZ decoder (`7,381 -> 7,349 B`, `-32 B`).
   - `#1025` (`17d518c3`, `@bruce-104`, `45,353 B`, `cabc33ec` at `19:47Z`): `#1024` KG + `10,508 B` verifier (`-20 B`, entry-jump low-byte index init + dictionary-base fold).
   - **`#1027` (`733dc9e1`, `@iwantaname21`, `master` HEAD `51acdfbd` from `20:29Z` to `23:11Z`):** **`45,001 B`** (`7,337 KG + 27,156 SG + 10,508 VF`, score `184,817,856,457`): 150 packer words moved into dead signer holes (`-600 B` vs `#1022`), `#1024`'s decoder in a fall-through keygen stage (`-12 B` vs `#1024`), and `#1025`'s `10,508 B` verifier. Hits **`986` files + `14` dirs = `1,000 / 1,000` submission entries** (`0` entry headroom).
7. **Open Validating Queue at Edition 008 (`22:35Z`; outcomes in item 9):**
   - **`#1038` (`9f8877ef`, `@RKursatV`, `43,781 B` claimed = `7,305 KG + 26,032 SG + 10,444 VF`):** re-submission of `#1037` (failed Benchmark) adding four signer deduplication/generation cuts (`-1,100 B`) onto `#1032`.
   - `#1035` (`6439128f`, `@kasimir47`, `44,816 B` claimed = `7,340 KG + 27,156 SG + 10,320 VF`): unified even/odd verifier loop (`10,320 B` lowest claimed verifier).
   - `#1032` (`3803b2c6`, `@Sikloon-btc`, `44,881 B` claimed = `7,305 KG + 27,132 SG + 10,444 VF`), `#1030` (`d0c64ca1`, `@prasincs`, `44,933 B` claimed), and off-frontier `#1033` (`cdab1b7b`, `@dumbjack`, `45,345 B` claimed).
   - Cancelled: `#1026`, `#1028`, `#1029`, `#1031`, `#1036`. Failed: `#1034` (Setup), `#1037` (Benchmark).
8. **Strategic Bifurcation (`S = 2,753 B` vs Bytecode VM at `S = 2,754 B`):**
   - **`#974`-family `S = 2,753 B` is NO-GO** ([`negatives/s2753-feasibility-nogo.md`](../negatives/s2753-feasibility-nogo.md)): `22,031.994560` bits (`7.994560`-bit deficit), `2,259/2,259` verify compressions, `Stride91.signedBand` `0.00000036 * 2^-127` slack.
   - **New-geometry `S = 2,753 B` active research:** [`cohen2026ringgolf`](../papers/cohen2026ringgolf.md) (`bramcohen/shrincsplus-ring-golf`, **Uniform12** layered-ring FTS, `2,049`-wide, `K = 4,379`, `T = 98,791`, `92`-bit salt) targets `S = 2,753 B` via two unvalidated parameterizations (`docs/Leader2754.md`, `docs/Uniform2753Frozen.md`), with `581.362853 μG` forecast remaining and a large symbolic-compression/packaging gap (`10,122` + `2,081` modules vs `1,000`-entry cap).
   - **Untapped Bytecode VM Frontier on `S = 2,754 B`:** `~4.1 KB` Keygen VM drop + `~12+ KB` Hybrid Sign VM drop remain completely unexploited on `master` `#1027` (`45,001 B -> < 30,000 B`).
9. **Eight Promotions (`45,001 B -> 41,350 B`, `2026-12-18T23:11Z -> 2026-12-19T18:20Z`):**
   - `#1030` (`d0c64ca1`, `@prasincs`, `44,933 B`, `2e87c6ef` at `23:11Z`) and `#1032` (`3803b2c6`, `@Sikloon-btc`, `44,881 B`, `aaf8af91` at `23:43Z`).
   - `#1038` (`9f8877ef`, `@RKursatV`, `43,781 B`, `1c698d99` at `03:43Z`): four signer deduplication/generation cuts on `#1032`. `#1035` (`6439128f`, `44,816 B`) verified at `03:31Z` but was superseded; `#1033` (`cdab1b7b`, `45,345 B`) verified and rejected.
   - `#1040` (`ec279080`, `@Sikloon-btc`, `43,657 B`, `0fb68168` at `04:56Z`): `#1038`'s keygen and signer with `#1035`'s `10,320 B` verifier (`#1039`, the same tree, failed at Setup).
   - `#1041` (`296f346f`, `@prasincs`, `43,246 B`, `5782a24f` at `06:05Z`): 33 single-step links on `#1018`.
   - `#1043` (`858159ac`, `@prasincs`, `41,986 B`, `2c602717` at `13:12Z`): 50 links, including shared routines with stack-pointer dispatchers and start-up-generated search books. `#1042` (`0ba8e4cd`, `@RKursatV`, `42,009 B` claimed) failed at Benchmark.
   - `#1044` (`a7d949a8`, `@Sikloon-btc`, `41,546 B`, `5df309d4` at `15:16Z`): `#1043` + `#1042`'s `9,632 B` verifier. `#1045` (`56b46bc5`, `43,142 B`) verified and rejected.
   - **`#1046` (`f97dd127`, `@prasincs`, CURRENT `master` HEAD `1bf5d1eb`, promoted `18:20Z`):** **`41,350 B`** (`7,114 KG + 24,596 SG + 9,640 VF`, score `184,817,852,806`).
10. **Open Validating Queue at `19:17Z`:**
   - **`#1050` (`979dcf0d`, `@RKursatV`, `39,264 B` claimed = `6,656 KG + 23,452 SG + 9,156 VF`):** nineteen native cuts on `#1032`, lowest claim.
   - **`#1048` (`3d223292`, `@hashsmasher420`, OUR submission, `39,576 B` claimed = `3,224 KG + 26,032 SG + 10,320 VF`):** first bytecode VM keygen on `S = 2,754 B` (item 11).
   - `#1053` (`e77a13d0`, `@prasincs`, `40,106 B`), `#1047` (`dc66725b`, `@Sikloon-btc`, `41,338 B`), and off-frontier `#1051` (`235c398a`, `41,414 B`) and `#1052` (`9261ebb4`, `41,542 B`). Cancelled: `#1049`.
11. **Bytecode VM Arrives on `S = 2,754 B`:** `3d223292` cashes the `~4.1 KB` Keygen VM drop predicted in [`leads/s2754-under-30kb-rvvm-compression.md`](../leads/s2754-under-30kb-rvvm-compression.md) (`7,305 -> 3,224 B`), with a hypothesis-free Lean proof ([`concepts/harvard-kgvm-sgvm-architecture.md`](../concepts/harvard-kgvm-sgvm-architecture.md)). Native work keeps pace: the native keygen fell `7,305 -> 6,656 B` (claimed) over the same day, so the VM's lead over native keygen is `~3.4 KB`. A Hybrid Sign VM remains untried.
12. **Whole-Signer VM Ruled Out (edition 010, analysis):** a VM like `3d223292`'s cannot host the whole signer: its proven worst case is already 91% of the `2^36` signing limit, and emulation would put it 4-9x over ([`negatives/s2754-whole-signer-vm-cycle-nogo.md`](../negatives/s2754-whole-signer-vm-cycle-nogo.md)). A cold-code hybrid (`~-6.5 KB`) is the remaining VM route for signing.
