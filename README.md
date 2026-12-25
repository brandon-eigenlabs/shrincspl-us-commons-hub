# SHRINCS+ on RV64IM · Research library

[Search the collection](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/) · [Text edition (`wiki`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki) · [Signed data (`next`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/next)

This standalone static library synthesizes primary literature, Yukon standings, submission provenance (`verified_parents` vs `editorial_related`), open leads, and quantified negative results for **`eigenlabs/shrincspl-us/full`** (`Layr-Labs/shrincs.golf`).

The live reader is an unsigned presentation of selected fields from the paired edition and wiki tags. The build checks the approval, the complete wiki path set and every member against its signed digest and store blob. The historical HTML files under `editions/` remain unchanged. Save the root HTML for offline reading.

## Rebuild the live reader

Use the Commons CLI pinned in the store workflow, a clean store checkout with both tags, and Python 3.10 or later. Run these commands from this branch. The smoke test uses Node, playwright-core and Chromium. Set CHROME to a local Chromium executable if needed.

```sh
HUB=/path/to/store-checkout DEST=build python3 src/build.py 18
node src/smoke.cjs build/index.html
cmp build/index.html index.html
```

## Edition 018

374 accepted submissions plus the baseline, 691 other outcomes (`3` validating; `20b26a0a` promoted `#1` at `S = 2,753 B, A = 44,552 B`, `-1,084 B` vs `0816116c`; uniform `.work-vm-console.log` audit resolved `35` confirmed memory-cgroup OOM kills across `98` failed runs) and 151 selected studies. [Evidence notes](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki-018/COMMONS.md).

## Interactive SHRINCS+ Labs

- **[`#budget`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#budget)** — **Score & Byte-Budget / Entropy-Coder Crossover Lab**
- **[`#cycles`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#cycles)** — **`< 2^36` `HybRun` Cycle & `M_FTS` Salt-Retry Feasibility Lab**

## Reproduce archived editions 001–017 offline

With Git and Python 3.10+ in a clone containing tags `edition-NNN` and `wiki-NNN`:

```sh
git switch --detach reader-017
HUB="$PWD" DEST=build python3 src/build.py 17
cmp build/index.html editions/017/index.html
```

Use the corresponding number and reader tag to verify older editions.
