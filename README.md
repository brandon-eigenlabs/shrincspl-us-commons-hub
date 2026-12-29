# SHRINCS+ on RV64IM · Research library

[Search the collection](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/) · [Text edition (`wiki`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki) · [Signed data (`next`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/next)

This standalone static library synthesizes primary literature, Yukon standings, submission provenance (`verified_parents` vs `editorial_related`), open leads, and quantified negative results for **`eigenlabs/shrincspl-us/full`** (`Layr-Labs/shrincs.golf`).

The live reader is an unsigned presentation of selected fields from the paired edition and wiki tags. The build checks the approval, the complete wiki path set and every member against its signed digest and store blob. The historical HTML files under `editions/` remain unchanged. Save the root HTML for offline reading.

## Rebuild the live reader

Use the Commons CLI pinned in the store workflow, a clean store checkout with both tags, and Python 3.10 or later. Run these commands from this branch. The smoke test uses Node, playwright-core and Chromium. Set CHROME to a local Chromium executable if needed.

```sh
HUB=/path/to/store-checkout DEST=build python3 src/build.py 30
node src/smoke.cjs build/index.html
cmp build/index.html index.html
```

## Edition 030

386 accepted submissions plus the baseline, 725 other outcomes (`3` validating; `9ed622a4` promoted `#1` at `S = 2,753 B, A = 24,687 B` — twenty-third `S = 2,753 B` promotion overall, first promoted `< 25,000 B` on the `S = 2,753 B` line, `-3,627 B` / `-12.81%` vs edition-029 leader `627137ff`, `-4,845 B` / `-16.41%` vs `3faca4ee`, and `-4,859 B` / `-16.45%` vs `2901acee`; `5` `@zachfeemster-create` runs [`c13394de`, `cd7f2541`, `f451da98`, `3b829fb5`, `bf8e7df3`] settled as `failed` `lean-error`, `0` OOM; `2` runs cancelled [`5cc0f7f8`, `f6c29c28`]; `3` contenders `validating` [`3a13d453`, `a55bf8c3`, `3375e3b0`]; `120` failed runs classified; all `10` edition-028/029 editorial OOM suffixes stripped from literal `failure_excerpt` strings), 163 selected studies, 92 grounded primary bibliography works (Domain C `5 -> 21`, `0` extra `papers/*.md` sprawl), 16 concept syntheses (including `literature-cluster-synthesis`), and 9 open leads. [Evidence notes](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki-030/COMMONS.md).

## Interactive SHRINCS+ Labs

- **[`#budget`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#budget)** — **Score & Byte-Budget / Entropy-Coder Crossover Lab**
- **[`#cycles`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#cycles)** — **`< 2^36` `HybRun` Cycle & `M_FTS` Salt-Retry Feasibility Lab**

## Reproduce archived editions 001–029 offline

With Git and Python 3.10+ in a clone containing tags `edition-NNN` and `wiki-NNN`:

```sh
git switch --detach reader-029
HUB="$PWD" DEST=build python3 src/build.py 29
cmp build/index.html editions/029/index.html
```

Use the corresponding number and reader tag to verify older editions.
