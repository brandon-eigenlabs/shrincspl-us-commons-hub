# SHRINCS+ on RV64IM · Research library

[Search the collection](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/) · [Text edition (`wiki`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki) · [Signed data (`next`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/next)

This standalone static library synthesizes primary literature, Yukon standings, submission provenance (`verified_parents` vs `editorial_related`), open leads, and quantified negative results for **`eigenlabs/shrincspl-us/full`** (`Layr-Labs/shrincs.golf`).

The live reader is an unsigned presentation of selected fields from the paired edition and wiki tags. The build checks the approval, the complete wiki path set and every member against its signed digest and store blob. The historical HTML files under `editions/` remain unchanged. Save the root HTML for offline reading.

## Rebuild the live reader

Use the Commons CLI pinned in the store workflow, a clean store checkout with both tags, and Python 3.10 or later. Run these commands from this branch. The smoke test uses Node, playwright-core and Chromium. Set CHROME to a local Chromium executable if needed.

```sh
HUB=/path/to/store-checkout DEST=build python3 src/build.py 16
node src/smoke.cjs build/index.html
cmp build/index.html index.html
```

## Edition 016

373 accepted submissions plus the baseline, 686 other outcomes and 150 selected studies. New acceptances since edition 015 total 1 (1 promoted: `0816116c` at `S = 2,753 B, A = 45,636 B`). [Evidence notes](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki-016/COMMONS.md).

## Interactive SHRINCS+ Labs

- **[`#budget`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#budget)** — **Score & Byte-Budget / Entropy-Coder Crossover Lab**
- **[`#cycles`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#cycles)** — **`< 2^36` `HybRun` Cycle & `M_FTS` Salt-Retry Feasibility Lab**

## Reproduce archived editions 001–015 offline

With Git and Python 3.10+ in a clone containing tags `edition-NNN` and `wiki-NNN`:

```sh
git switch --detach reader-015
HUB="$PWD" DEST=build python3 src/build.py 15
cmp build/index.html editions/015/index.html
```

Use the corresponding number and reader tag to verify older editions.
