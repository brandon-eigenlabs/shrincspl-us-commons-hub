# SHRINCS+ on RV64IM · Research library

[Search the collection](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/) · [Text edition (`wiki`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki) · [Signed data (`next`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/next)

This standalone static library synthesizes primary literature, Yukon standings, submission provenance (`verified_parents` vs `editorial_related`), open leads, and quantified negative results for **`eigenlabs/shrincspl-us/full`** (`Layr-Labs/shrincs.golf`).

The live reader is an unsigned presentation of selected fields from the paired edition and wiki tags. The build checks the approval, the complete wiki path set and every member against its signed digest and store blob. The historical HTML files under `editions/` remain unchanged. Save the root HTML for offline reading.

## Rebuild the live reader

Use the Commons CLI pinned in the store workflow, a clean store checkout with both tags, and Python 3.10 or later. Run these commands from this branch. The smoke test uses Node, playwright-core and Chromium. Set CHROME to a local Chromium executable if needed.

```sh
HUB=/path/to/store-checkout DEST=build python3 src/build.py 39
node src/smoke.cjs build/index.html
cmp build/index.html index.html
```

## Edition 039

401 accepted submissions plus the baseline, 749 other outcomes (`2` validating; **three new `S = 2,753 B` promotions tightened `#1` by `-66 B` to `bca2e66c`** — `79505cd6` [`@zachfeemster-create`, `A = 23,475 B`, score `184,750,726,067`; `promotedSourceRef` `185c0411` / `contractCommit` `581dedde` sharing tree `fe1443f9` verified `2,436 KG + 14,490 SG + 6,549 VF` [`-4w` VF atop `219e7f7e`] + `73`-module `debug.skipKernelTC` removals, note body reused stale `A=29190` template], `849bb9ca` [`@ercw`, `A = 23,443 B`, score `184,750,726,035`; submitter-reported `-5w` SG `14,470 B` + `-7w` VF `6,537 B` (`1,398w`, smallest promoted VF) atop `219e7f7e`], and new `#1` `bca2e66c` [`@ocknamo-bit`, `S = 2,753 B, A = 23,425 B, C = 550,600`, thirty-eighth `S = 2,753 B` promotion overall / thirty-seventh since `ea9edac5`, score `184,750,726,017`; submitter-reported `-13w` SG `14,444 B` (`3,012w + 1,196 B` disk) + `-5w` VF `6,545 B` (`1,400w`) atop `34f76a52`, not independently re-audited locally]; zero new rejections, cancellations, or failures [`133/133` failed logs classified]; `2` contenders `validating` [`938354f3` `claimedScore` `184,750,726,003` / header `A23411` with reused older note body, `ae797a6c` note-reported `23,318 B` atop `bca2e66c`, both awaiting official verification]; `edition-038` Bitcoin-verified at block `982531` [`d80792e8...`, `44` confirmations]; all `3` literature leads rebased onto `bca2e66c` [`<= 23,361 / 23,297 / 23,329 B`]; all `3` deferred `edition-038` polish items cleared; `551` cumulative unique non-404 attribution records checked [`0` accepted edges]), 178 selected studies, 92 grounded primary bibliography works (`0` extra `papers/*.md` sprawl), 16 concept syntheses (including `literature-cluster-synthesis`), 9 open leads, and 13 local dead-end studies (`21` register entries). [Evidence notes](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki-039/COMMONS.md).

## Interactive SHRINCS+ Labs

- **[`#budget`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#budget)** — **Score & Byte-Budget / Entropy-Coder Crossover Lab**
- **[`#cycles`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#cycles)** — **`< 2^36` `HybRun` Cycle & `M_FTS` Salt-Retry Feasibility Lab**

## Reproduce archived editions 001–038 offline

With Git and Python 3.10+ in a clone containing tags `edition-NNN` and `wiki-NNN`:

```sh
git switch --detach reader-038
HUB="$PWD" DEST=build python3 src/build.py 38
cmp build/index.html editions/038/index.html
```

Use the corresponding number and reader tag to verify older editions.
