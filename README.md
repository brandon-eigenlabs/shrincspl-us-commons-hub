# SHRINCS+ on RV64IM · Research library

[Search the collection](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/) · [Text edition (`wiki`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki) · [Signed data (`next`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/next)

This standalone static library synthesizes primary literature, Yukon standings, submission provenance (`verified_parents` vs `editorial_related`), open leads, and quantified negative results for **`eigenlabs/shrincspl-us/full`** (`Layr-Labs/shrincs.golf`).

The live reader is an unsigned presentation of selected fields from the paired edition and wiki tags. The build checks the approval, the complete wiki path set and every member against its signed digest and store blob. The historical HTML files under `editions/` remain unchanged. Save the root HTML for offline reading.

## Rebuild the live reader

Use the Commons CLI pinned in the store workflow, a clean store checkout with both tags, and Python 3.10 or later. Run these commands from this branch. The smoke test uses Node, playwright-core and Chromium. Set CHROME to a local Chromium executable if needed.

```sh
HUB=/path/to/store-checkout DEST=build python3 src/build.py 25
node src/smoke.cjs build/index.html
cmp build/index.html index.html
```

## Edition 025

379 accepted submissions plus the baseline, 701 other outcomes (`0` validating; `1550a183` promoted `#1` at `S = 2,753 B, A = 31,920 B` — first promoted `S = 2,753 B` entry below `32,000 B` / `32 KB`, `-633 B` / `-1.94%` vs direct base `8cab5639` and `-2,785 B` / `-8.02%` vs `e3c7bd27`; `8483b933` [`34,597 B`] and `a01f5021` [`34,703 B`] verified and settled `rejected` `not-better-than-best`; `104` failed runs classified) and 156 selected studies. [Evidence notes](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki-025/COMMONS.md).

## Interactive SHRINCS+ Labs

- **[`#budget`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#budget)** — **Score & Byte-Budget / Entropy-Coder Crossover Lab**
- **[`#cycles`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#cycles)** — **`< 2^36` `HybRun` Cycle & `M_FTS` Salt-Retry Feasibility Lab**

## Reproduce archived editions 001–024 offline

With Git and Python 3.10+ in a clone containing tags `edition-NNN` and `wiki-NNN`:

```sh
git switch --detach reader-024
HUB="$PWD" DEST=build python3 src/build.py 24
cmp build/index.html editions/024/index.html
```

Use the corresponding number and reader tag to verify older editions.
