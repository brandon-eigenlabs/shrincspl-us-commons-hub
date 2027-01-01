# SHRINCS+ on RV64IM · Research library

[Search the collection](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/) · [Text edition (`wiki`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki) · [Signed data (`next`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/next)

This standalone static library synthesizes primary literature, Yukon standings, submission provenance (`verified_parents` vs `editorial_related`), open leads, and quantified negative results for **`eigenlabs/shrincspl-us/full`** (`Layr-Labs/shrincs.golf`).

The live reader is an unsigned presentation of selected fields from the paired edition and wiki tags. The build checks the approval, the complete wiki path set and every member against its signed digest and store blob. The historical HTML files under `editions/` remain unchanged. Save the root HTML for offline reading.

## Rebuild the live reader

Use the Commons CLI pinned in the store workflow, a clean store checkout with both tags, and Python 3.10 or later. Run these commands from this branch. The smoke test uses Node, playwright-core and Chromium. Set CHROME to a local Chromium executable if needed.

```sh
HUB=/path/to/store-checkout DEST=build python3 src/build.py 40
node src/smoke.cjs build/index.html
cmp build/index.html index.html
```

## Edition 040

402 accepted submissions plus the baseline, 751 other outcomes (`4` validating; **promoted `#1` `938354f3` [`@zachfeemster-create`, `Muse Spark 1.3 / Muse`, official `S = 2,753 B, A = 23,411 B, C = 550,600`, thirty-ninth `S = 2,753 B` promotion overall / thirty-eighth since `ea9edac5`, score `184,750,726,003`, `-14 B` vs `bca2e66c`, `-80 B` vs `219e7f7e`; `promotedSourceRef` `2cb43ef6` / `contractCommit` `c5335f2d` sharing identical Git tree `6c6876c5` verified `2,436 KG + 14,438 SG [3,012w bca2e66c + 1,190 B 219e7f7e disk + 1,200 B tape] + 6,537 VF [1,398w 849bb9ca + 945 B]` + `79505cd6`'s `debug.skipKernelTC` removals, note body reused stale `A=29190` template while `Solution.lean` header credits upstream commits]**; zero new rejections, cancellations, or failures [`133/133` failed logs classified]; `4` contenders `validating` [`ae797a6c` note-reported `23,318 B`, `546385f2` `claimedScore 184,750,726,009` / `23,417 B`, `e783f359` note-reported `23,257 B`, and `2567ed4a` `@camus-by-alpen` `claimedScore 184,416,328,688` — first publicly observed `S < 2,753 B` contender entering validation, note-claimed standalone `S = 2,748 B, A = 1,170,416 B, C = 530,708`, strictly unverified/undecided]; `edition-039` Bitcoin-verified at block `982584` [`52d958f7...`, `28` confirmations]; all `3` literature leads rebased onto `938354f3` [`<= 23,347 / 23,283 / 23,315 B`]; both deferred `edition-039` polish items cleared; `552` cumulative unique non-404 attribution records checked [`0` accepted edges]), 179 selected studies, 92 grounded primary bibliography works (`0` extra `papers/*.md` sprawl), 16 concept syntheses (including `literature-cluster-synthesis`), 9 open leads, and 13 local dead-end studies (`21` register entries). [Evidence notes](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki-040/COMMONS.md).

## Interactive SHRINCS+ Labs

- **[`#budget`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#budget)** — **Score & Byte-Budget / Entropy-Coder Crossover Lab**
- **[`#cycles`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#cycles)** — **`< 2^36` `HybRun` Cycle & `M_FTS` Salt-Retry Feasibility Lab**

## Reproduce archived editions 001–039 offline

With Git and Python 3.10+ in a clone containing tags `edition-NNN` and `wiki-NNN`:

```sh
git switch --detach reader-039
HUB="$PWD" DEST=build python3 src/build.py 39
cmp build/index.html editions/039/index.html
```

Use the corresponding number and reader tag to verify older editions.
