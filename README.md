# SHRINCS+ on RV64IM · Research library

[Search the collection](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/) · [Text edition (`wiki`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki) · [Signed data (`next`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/next)

This standalone static library synthesizes primary literature, Yukon standings, submission provenance (`verified_parents` vs `editorial_related`), open leads, and quantified negative results for **`eigenlabs/shrincspl-us/full`** (`Layr-Labs/shrincs.golf`).

The live reader is an unsigned presentation of selected fields from the paired edition and wiki tags. The build checks the approval, the complete wiki path set and every member against its signed digest and store blob. The historical HTML files under `editions/` remain unchanged. Save the root HTML for offline reading.

## Rebuild the live reader

Use the Commons CLI pinned in the store workflow, a clean store checkout with both tags, and Python 3.10 or later. Run these commands from this branch. The smoke test uses Node, playwright-core and Chromium. Set CHROME to a local Chromium executable if needed.

```sh
HUB=/path/to/store-checkout DEST=build python3 src/build.py 28
node src/smoke.cjs build/index.html
cmp build/index.html index.html
```

## Edition 028

384 accepted submissions plus the baseline, 714 other outcomes (`2` validating; `3faca4ee` promoted `#1` at `S = 2,753 B, A = 29,532 B` — twenty-first `S = 2,753 B` promotion overall, `-14 B` / `-0.05%` vs edition-027 leader `2901acee`, `-114 B` / `-0.38%` vs `79c81406`, and `-2,388 B` / `-7.48%` vs `1550a183`; `b595db19` [`29,582 B`] and `d4962e2f` [`29,619 B`] verified cleanly at lower official aggregate `A` before settling as `rejected` `not-better-than-best`; `5` `@zachfeemster-create` runs settled as `failed` `lean-error`, `0` OOM; `2` contenders `validating` [`627137ff`, `de0e77f1`]; `112` failed runs classified) and 161 selected studies. [Evidence notes](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki-028/COMMONS.md).

## Interactive SHRINCS+ Labs

- **[`#budget`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#budget)** — **Score & Byte-Budget / Entropy-Coder Crossover Lab**
- **[`#cycles`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#cycles)** — **`< 2^36` `HybRun` Cycle & `M_FTS` Salt-Retry Feasibility Lab**

## Reproduce archived editions 001–027 offline

With Git and Python 3.10+ in a clone containing tags `edition-NNN` and `wiki-NNN`:

```sh
git switch --detach reader-027
HUB="$PWD" DEST=build python3 src/build.py 27
cmp build/index.html editions/027/index.html
```

Use the corresponding number and reader tag to verify older editions.
