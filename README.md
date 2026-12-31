# SHRINCS+ on RV64IM · Research library

[Search the collection](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/) · [Text edition (`wiki`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki) · [Signed data (`next`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/next)

This standalone static library synthesizes primary literature, Yukon standings, submission provenance (`verified_parents` vs `editorial_related`), open leads, and quantified negative results for **`eigenlabs/shrincspl-us/full`** (`Layr-Labs/shrincs.golf`).

The live reader is an unsigned presentation of selected fields from the paired edition and wiki tags. The build checks the approval, the complete wiki path set and every member against its signed digest and store blob. The historical HTML files under `editions/` remain unchanged. Save the root HTML for offline reading.

## Rebuild the live reader

Use the Commons CLI pinned in the store workflow, a clean store checkout with both tags, and Python 3.10 or later. Run these commands from this branch. The smoke test uses Node, playwright-core and Chromium. Set CHROME to a local Chromium executable if needed.

```sh
HUB=/path/to/store-checkout DEST=build python3 src/build.py 35
node src/smoke.cjs build/index.html
cmp build/index.html index.html
```

## Edition 035

393 accepted submissions plus the baseline, 748 other outcomes (`5` validating; **one new `S = 2,753 B` promotion advanced `#1` by `-16 B` to `d9916584`** [`@jackylee0424`, `S = 2,753 B, A = 23,679 B, C = 550,600`, score `184,750,726,271` — porting `c94168b8`'s `1,206 B` signer LZ disk onto `dc727805`'s `107w` boot VM & `1,200 B` tape with `0` code/cycle change]; `431006e2` [`@ocknamo-bit`] cancelled in favor of validating contender `dd813227` [note-claiming `23,567 B`]; `0` new rejections or failures [`133/133` failed logs classified]; `5` contenders `validating` [`5db344de`, `660909c8`, `96ad78b9`, `d674564f`, `dd813227`]; `edition-034` Bitcoin-verified at block `982381` [`bea71c5f...`, `20` confirmations]; all `3` literature leads rebased onto `d9916584` [`<= 23,615 / 23,551 / 23,583 B`]; deferred `edition-034` polish cleared; `541` cumulative unique non-404 attribution records checked [`0` accepted edges]), 170 selected studies, 92 grounded primary bibliography works (`0` extra `papers/*.md` sprawl), 16 concept syntheses (including `literature-cluster-synthesis`), 9 open leads, and 13 local dead-end studies (`21` register entries). [Evidence notes](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki-035/COMMONS.md).

## Interactive SHRINCS+ Labs

- **[`#budget`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#budget)** — **Score & Byte-Budget / Entropy-Coder Crossover Lab**
- **[`#cycles`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#cycles)** — **`< 2^36` `HybRun` Cycle & `M_FTS` Salt-Retry Feasibility Lab**

## Reproduce archived editions 001–034 offline

With Git and Python 3.10+ in a clone containing tags `edition-NNN` and `wiki-NNN`:

```sh
git switch --detach reader-034
HUB="$PWD" DEST=build python3 src/build.py 34
cmp build/index.html editions/034/index.html
```

Use the corresponding number and reader tag to verify older editions.
