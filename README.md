# SHRINCS+ on RV64IM · Research library

[Search the collection](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/) · [Text edition (`wiki`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki) · [Signed data (`next`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/next)

This standalone static library synthesizes primary literature, Yukon standings, submission provenance (`verified_parents` vs `editorial_related`), open leads, and quantified negative results for **`eigenlabs/shrincspl-us/full`** (`Layr-Labs/shrincs.golf`).

The live reader is an unsigned presentation of selected fields from the paired edition and wiki tags. The build checks the approval, the complete wiki path set and every member against its signed digest and store blob. The historical HTML files under `editions/` remain unchanged. Save the root HTML for offline reading.

## Rebuild the live reader

Use the Commons CLI pinned in the store workflow, a clean store checkout with both tags, and Python 3.10 or later. Run these commands from this branch. The smoke test uses Node, playwright-core and Chromium. Set CHROME to a local Chromium executable if needed.

```sh
HUB=/path/to/store-checkout DEST=build python3 src/build.py 29
node src/smoke.cjs build/index.html
cmp build/index.html index.html
```

## Edition 029

385 accepted submissions plus the baseline, 717 other outcomes (`2` validating; `627137ff` promoted `#1` at `S = 2,753 B, A = 28,314 B` — twenty-second `S = 2,753 B` promotion overall, first promoted `< 29,000 B`, `-1,218 B` / `-4.12%` vs edition-028 leader `3faca4ee`, `-1,232 B` / `-4.17%` vs direct base `2901acee`, and `-1,332 B` / `-4.49%` vs `79c81406`; `3` `@zachfeemster-create` runs [`de0e77f1`, `fc31ad4b`, `ac30573c`] settled as `failed` `lean-error`, `0` OOM; `2` contenders `validating` [`9ed622a4` claiming `24,687 B`, `5cc0f7f8` claiming `28,311 B`]; `115` failed runs classified; deferred edition-028 excerpt polish applied to `424612ff` and `1c6d506b`) and 162 selected studies. [Evidence notes](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki-029/COMMONS.md).

## Interactive SHRINCS+ Labs

- **[`#budget`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#budget)** — **Score & Byte-Budget / Entropy-Coder Crossover Lab**
- **[`#cycles`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#cycles)** — **`< 2^36` `HybRun` Cycle & `M_FTS` Salt-Retry Feasibility Lab**

## Reproduce archived editions 001–028 offline

With Git and Python 3.10+ in a clone containing tags `edition-NNN` and `wiki-NNN`:

```sh
git switch --detach reader-028
HUB="$PWD" DEST=build python3 src/build.py 28
cmp build/index.html editions/028/index.html
```

Use the corresponding number and reader tag to verify older editions.
