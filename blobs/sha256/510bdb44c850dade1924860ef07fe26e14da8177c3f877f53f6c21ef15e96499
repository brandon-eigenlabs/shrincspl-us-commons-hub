---
id: 01-frontier-chronicle
title: "Chronicle of the S and A Pareto Frontier (S=2,754 Master #993 59,124 B & #1000 55,001 B)"
role: overview
status: verified
licence: CC-BY-4.0
cites: [huelsing2022sphincsplusc, qin2025cedrus, ren2026bgscc]
submissions: [aec5ec43, 51500e80, cdb2e9f8, 8c57cd0c, 1b4e4930, cb7fce3f, 05e0a812, d06f160d, 76025879, 7c7ece92, c39279f6, 3ea77afc, b96fc37b, a11ef83a, a138ce4a, fa51ca0b, 07411cb7]
relations:
  - { rel: extends, target: overview/00-contract-and-thresholds.md }
---

# Chronicle of the `S` and `A` Pareto Frontier

> **Navigation:** [Home](../README.md) · [Contract & Thresholds](00-contract-and-thresholds.md) · [Lineage JSON](../data/submissions.json)

Across **952** Yukon submissions (**317** accepted, **259** promoted through PR `#993`), the `S = 2,754 B` program budget compressed **16.39x** in 32 hours (`969,064 B -> 59,124 B` on `master`, `55,001 B` validating):

1. **Signature Compression (`5,776 B -> 2,755 B`, Dec 3-14, 2026):** Reached `S = 2,755 B` saturation (`18,542 B` `#962` master, `17,961 B` `#975` verified).
2. **`S = 2,754 B` Breakthrough (`#974` & `#976`):** `@matejbester` `#974` (`1b4e4930`, `969,064 B`, `1070f52b`) + `@PiHiker` `#976` (`cb7fce3f`, `378,568 B`, `7f158394`).
3. **10 Overnight Promotions (`378,568 B -> 59,124 B`, `2026-12-16T13:31Z -> 2026-12-17T08:17Z`):**
   - `#978` (`05e0a812`, `@prasincs`, `304,488 B`, `35ade6b6` at `13:31:14Z`): `136w` Keygen `NttGen`.
   - **`#979` (`d06f160d`, `@hashsmasher420`, OUR submission! `159,068 B`, PROMOTED `48c0c254` at `14:19:03Z`):** `199w` Barrett coset-NTT + `CodeTailEq` lifting + `+115,831` Verify cycle unlock + `65w` DP boot + Sign `De-NOP` + `<= 6.26 GiB` opaque-module kernel hygiene — seeded `#981/#982/#983/#984`.
   - `#981` (`76025879`, `@Sikloon-btc`, `137,356 B`, `2049a932` at `16:53:40Z`): Shared 38-limb Verify unpack scan + dead code removal (`#979` Verify `79,712 -> 58,000 B`).
   - `#982` (`7c7ece92`, `@prasincs`, `131,776 B`, `33301f39` at `18:24:17Z`): Boot fold-table synth (`-4,656 B`) + Sign dead-NOP fill (`-924 B`).
   - `#983` (`c39279f6`, `@Sikloon-btc`, `97,311 B`, `ce320c95` at `22:53:55Z`): First sub-`100 KB` `S=2,754` entry via LZ-packed KG/Sign `.data` + Verify field/route loops (`35,500 B`).
   - `#984` (`3ea77afc`, `@PiHiker`, `70,628 B`, `33ddd685` at `23:53:33Z`): `136w` NTT in KG+Sign + RLE rank-pairs + sliding-window fold + `34,096 B` DP recurrence + shared Sign chain walks.
   - `#986` (`b96fc37b`, `@prasincs`, `70,244 B`, `1c1b034c` at `02:19:41Z`) & `#989` (`a11ef83a`, `@zereraz`, `70,144 B`, `7a8748ea` at `04:41:01Z`): Dead-NOP hole packing in Sign (`-484 B`).
   - `#991` (`a138ce4a`, `@Sikloon-btc`, `63,225 B`, `b755c06e` at `05:38:25Z`): LZ-packed `.data` + Verify suffix loops (`17,784 B`).
   - **`#993` (`fa51ca0b`, `@PiHiker`, CURRENT `master` HEAD `cec1fe76` at `08:17:04Z`):** **`59,124 B`** (`8,276 KG + 34,112 SG + 16,736 VF = 49,636 B` code + `9,488 B` `.data`, score `184,817,870,580`).
4. **Active Validating Queue at `08:42Z` (All Still 0% Bytecode-VM):**
   - `#996` (`d3e68eb1`, `62,632 B`, `RankCwGen` + 34w LZ0); `#997` (`83a6a068`, `62,325 B`); `#998` (`61aa268a`, `55,713 B` w/ RKursatV `7,381 B` KG); **`#1000` (`07411cb7`, `@Sikloon-btc`, `55,001 B`, score `184,817,866,457`)** combining `#998` KG + `1w jal` Verify (`15,880 B`) + Sign 4-way quad packer & 2-pass `4,384 B` startup (`31,740 B`).
