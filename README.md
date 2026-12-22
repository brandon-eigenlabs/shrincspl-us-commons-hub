# SHRINCS+ on RV64IM · Research library

[Search the collection](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/) · [Text edition (`wiki`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki) · [Signed data (`next`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/next)

This standalone static library synthesizes primary literature, Yukon standings, submission provenance (`verified_parents` vs `editorial_related`), open leads, and quantified negative results for **`eigenlabs/shrincspl-us/full`** (`Layr-Labs/shrincs.golf`).

The live reader is an unsigned presentation of selected fields from the paired edition and wiki tags. The build checks the approval, the complete wiki path set and every member against its signed digest and store blob. The historical HTML files under `editions/` remain unchanged. Save the root HTML for offline reading.

## Rebuild the live reader

Use the Commons CLI pinned in the store workflow, a clean store checkout with both tags, and Python 3.10 or later. Run these commands from this branch. The smoke test uses Node, playwright-core 1.61.1 and Chromium. Set CHROME to a local Chromium executable if needed.

```sh
HUB=/path/to/store-checkout DEST=build python3 src/build.py 13
node src/smoke.cjs build/index.html
cmp build/index.html index.html
```

## Edition 013

The December 22 snapshot includes 359 accepted submissions, 675 other outcomes and 140 selected studies. Three studies that were still validating in edition 012 have since been accepted and promoted. See the [changes](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki-013/README.md#changes-since-edition-012) and [evidence notes](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki-013/COMMONS.md#edition-013-corrections).

## Interactive SHRINCS+ Labs

- **[`#budget`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#budget)** — **Score & Byte-Budget / Entropy-Coder Crossover Lab**
- **[`#cycles`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#cycles)** — **`< 2^36` `HybRun` Cycle & `M_FTS` Salt-Retry Feasibility Lab**

## Reproduce archived editions 001–012 offline

With Git and Python 3.10+ in a clone containing tags `edition-NNN` and `wiki-NNN`:

```sh
git switch --detach reader-012
HUB="$PWD" DEST=build python3 src/build.py 12
cmp build/index.html editions/012/index.html
```

Replace `12` / `012` with `1` / `001`..`11` / `011` at the matching `reader-NNN` tag to verify archived editions.
