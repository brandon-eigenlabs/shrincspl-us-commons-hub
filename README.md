# SHRINCS+ on RV64IM · Research library

[Search the collection](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/) · [Text edition (`wiki`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki) · [Signed data (`next`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/next)

This standalone static library synthesizes primary literature, Yukon standings, submission provenance (`verified_parents` vs `editorial_related`), open leads, and quantified negative results for **`eigenlabs/shrincspl-us/full`** (`Layr-Labs/shrincs.golf`).

The live reader is an unsigned presentation of selected fields from the paired edition and wiki tags. The build checks the approval, the complete wiki path set and every member against its signed digest and store blob. The historical HTML files under `editions/` remain unchanged. Save the root HTML for offline reading.

## Rebuild the live reader

Use the Commons CLI pinned in the store workflow, a clean store checkout with both tags, and Python 3.10 or later. Run these commands from this branch. The smoke test uses Node, playwright-core and Chromium. Set CHROME to a local Chromium executable if needed.

```sh
HUB=/path/to/store-checkout DEST=build python3 src/build.py 36
node src/smoke.cjs build/index.html
cmp build/index.html index.html
```

## Edition 036

395 accepted submissions plus the baseline, 747 other outcomes (`2` validating; **two new `S = 2,753 B` promotions advanced `#1` by `-20 B` through `5db344de`** [`@GumbiiDigital`, `A = 23,663 B`, score `184,750,726,255`; submitter-reported `DivInv` + `zext32` + `LoopInv` + `1,206 B` `BootPack`] **to `660909c8`** [`@proofofhardness-a11y`, `S = 2,753 B, A = 23,659 B, C = 550,600`, score `184,750,726,251`; submitter-reported completeness-sheet weight retune cutting shipped signer cycles `68.69B -> 39.93B` and unlocking `28.8B` cycles / up to `81/44` relocation slack, not independently re-audited locally]; two verified non-improving rejections [`96ad78b9` at `23,779 B`, `d674564f` at `23,679 B`]; `0` new cancellations or failures [`133/133` failed logs classified]; `2` contenders `validating` [`dd813227` note-reported `23,567 B`, `34f76a52` note-reported `23,497 B`, awaiting official verification]; `edition-035` Bitcoin-verified at block `982406` [`3c46e581...`, `23` confirmations]; all `3` literature leads rebased onto `660909c8` [`<= 23,595 / 23,531 / 23,563 B`]; deferred `edition-035` polish cleared; `545` cumulative unique non-404 attribution records checked [`0` accepted edges]), 172 selected studies, 92 grounded primary bibliography works (`0` extra `papers/*.md` sprawl), 16 concept syntheses (including `literature-cluster-synthesis`), 9 open leads, and 13 local dead-end studies (`21` register entries). [Evidence notes](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki-036/COMMONS.md).

## Interactive SHRINCS+ Labs

- **[`#budget`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#budget)** — **Score & Byte-Budget / Entropy-Coder Crossover Lab**
- **[`#cycles`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#cycles)** — **`< 2^36` `HybRun` Cycle & `M_FTS` Salt-Retry Feasibility Lab**

## Reproduce archived editions 001–035 offline

With Git and Python 3.10+ in a clone containing tags `edition-NNN` and `wiki-NNN`:

```sh
git switch --detach reader-035
HUB="$PWD" DEST=build python3 src/build.py 35
cmp build/index.html editions/035/index.html
```

Use the corresponding number and reader tag to verify older editions.
