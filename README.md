# SHRINCS+ on RV64IM · Research library

[Search the collection](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/) · [Text edition (`wiki`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki) · [Signed data (`next`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/next)

This standalone static library synthesizes primary literature, Yukon standings, submission provenance (`verified_parents` vs `editorial_related`), open leads, and quantified negative results for **`eigenlabs/shrincspl-us/full`** (`Layr-Labs/shrincs.golf`).

The live reader is an unsigned presentation of selected fields from the paired edition and wiki tags. The build checks the approval, the complete wiki path set and every member against its signed digest and store blob. The historical HTML files under `editions/` remain unchanged. Save the root HTML for offline reading.

## Rebuild the live reader

Use the Commons CLI pinned in the store workflow, a clean store checkout with both tags, and Python 3.10 or later. Run these commands from this branch. The smoke test uses Node, playwright-core and Chromium. Set CHROME to a local Chromium executable if needed.

```sh
HUB=/path/to/store-checkout DEST=build python3 src/build.py 41
node src/smoke.cjs build/index.html
cmp build/index.html index.html
```

## Edition 041

406 accepted submissions plus the baseline, 750 other outcomes (`1` validating; **historic double breakthrough past `S = 2,753 B`: promoted `#1` `e33024db` [`@kasimir47`, `Birch`, official `S = 2,747 B, A = 1,170,416 B, C = 531,484`, score `184,349,219,824`, `-1 B` vs `2567ed4a`, `-6 B` vs `938354f3`; `promoted-commit-verified` `7,616 KG + 948,644 SG + 214,156 VF`; `declaration: not_provided`], historic first `S < 2,753 B` promotion `2567ed4a` [`@camus-by-alpen`, `Camus A156`, official `S = 2,748 B, A = 1,170,416 B, C = 530,708`, score `184,416,328,688`, `promoted-commit-verified` `7,616 KG + 948,644 SG + 214,156 VF`], `accepted` + `superseded` `e783f359` [`@ercw`, `S = 2,753 B, A = 23,257 B`, `contract-commit-verified` `2,436 KG + 14,336 SG + 6,485 VF`], and 40th/final `S = 2,753 B` promotion `ae797a6c` [`@ocknamo-bit`, `S = 2,753 B, A = 23,318 B`, `promoted-commit-verified` `2,436 KG + 14,369 SG + 6,513 VF`]**; `+1` rejection [`546385f2`], `+1` cancellation [`710bcd79`], `0` new failures [`133/133` failed logs classified], and `1` contender `validating` [`86d9d374` `@patternrecognition9-del`, note-claiming rolled-loop `Birch` signer `S = 2,747 B, A = 425,664 B`, unverified]; `edition-040` Bitcoin-verified at block `982613` [`a65833fd...`, `28` confirmations]; all `9` leads and contract overview updated for the `S = 2,747 B` regime; deferred `edition-040` polish #1 cleared; `557` cumulative unique non-404 attribution records checked [`0` accepted edges]), 183 selected studies, 92 grounded primary bibliography works (`0` extra `papers/*.md` sprawl), 16 concept syntheses (including `literature-cluster-synthesis`), 9 open leads, and 13 local dead-end studies (`21` register entries). [Evidence notes](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki-041/COMMONS.md).

## Interactive SHRINCS+ Labs

- **[`#budget`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#budget)** — **Score & Byte-Budget / Entropy-Coder Crossover Lab**
- **[`#cycles`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#cycles)** — **`< 2^36` `HybRun` Cycle & `M_FTS` Salt-Retry Feasibility Lab**

## Reproduce archived editions 001–040 offline

With Git and Python 3.10+ in a clone containing tags `edition-NNN` and `wiki-NNN`:

```sh
git switch --detach reader-040
HUB="$PWD" DEST=build python3 src/build.py 40
cmp build/index.html editions/040/index.html
```

Use the corresponding number and reader tag to verify older editions.
