# SHRINCS+ on RV64IM · Research library

[Search the collection](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/) · [Text edition (`wiki`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki) · [Signed data (`next`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/next)

This standalone static library synthesizes primary literature, Yukon standings, submission provenance (`verified_parents` vs `editorial_related`), open leads, and quantified negative results for **`eigenlabs/shrincspl-us/full`** (`Layr-Labs/shrincs.golf`).

The live reader is an unsigned presentation of selected fields from the paired edition and wiki tags. The build checks the approval, the complete wiki path set and every member against its signed digest and store blob. The historical HTML files under `editions/` remain unchanged. Save the root HTML for offline reading.

## Rebuild the live reader

Use the Commons CLI pinned in the store workflow, a clean store checkout with both tags, and Python 3.10 or later. Run these commands from this branch. The smoke test uses Node, playwright-core and Chromium. Set CHROME to a local Chromium executable if needed.

```sh
HUB=/path/to/store-checkout DEST=build python3 src/build.py 27
node src/smoke.cjs build/index.html
cmp build/index.html index.html
```

## Edition 027

383 accepted submissions plus the baseline, 709 other outcomes (`4` validating; `2901acee` promoted `#1` at `S = 2,753 B, A = 29,546 B` — twentieth `S = 2,753 B` promotion overall, `-100 B` / `-0.34%` vs edition-026 leader `79c81406` and `-2,374 B` / `-7.44%` vs `1550a183`; `4414d5d3` failed via `10h 00m 12s` `RuntimeMaxSec` comparator `timeout` after clean `3,899`-job Lake build and `0` OOM; `4` `S = 2,753 B` contenders `validating` [`b595db19`, `3faca4ee`, `d4962e2f`, `627137ff`]; `107` failed runs classified) and 160 selected studies. [Evidence notes](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki-027/COMMONS.md).

## Interactive SHRINCS+ Labs

- **[`#budget`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#budget)** — **Score & Byte-Budget / Entropy-Coder Crossover Lab**
- **[`#cycles`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#cycles)** — **`< 2^36` `HybRun` Cycle & `M_FTS` Salt-Retry Feasibility Lab**

## Reproduce archived editions 001–026 offline

With Git and Python 3.10+ in a clone containing tags `edition-NNN` and `wiki-NNN`:

```sh
git switch --detach reader-026
HUB="$PWD" DEST=build python3 src/build.py 26
cmp build/index.html editions/026/index.html
```

Use the corresponding number and reader tag to verify older editions.
