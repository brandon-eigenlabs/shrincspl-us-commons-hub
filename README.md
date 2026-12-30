# SHRINCS+ on RV64IM · Research library

[Search the collection](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/) · [Text edition (`wiki`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki) · [Signed data (`next`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/next)

This standalone static library synthesizes primary literature, Yukon standings, submission provenance (`verified_parents` vs `editorial_related`), open leads, and quantified negative results for **`eigenlabs/shrincspl-us/full`** (`Layr-Labs/shrincs.golf`).

The live reader is an unsigned presentation of selected fields from the paired edition and wiki tags. The build checks the approval, the complete wiki path set and every member against its signed digest and store blob. The historical HTML files under `editions/` remain unchanged. Save the root HTML for offline reading.

## Rebuild the live reader

Use the Commons CLI pinned in the store workflow, a clean store checkout with both tags, and Python 3.10 or later. Run these commands from this branch. The smoke test uses Node, playwright-core and Chromium. Set CHROME to a local Chromium executable if needed.

```sh
HUB=/path/to/store-checkout DEST=build python3 src/build.py 32
node src/smoke.cjs build/index.html
cmp build/index.html index.html
```

## Edition 032

389 accepted submissions plus the baseline, 736 other outcomes (`3` validating; **three consecutive `S = 2,753 B` promotions drove `#1` below `24,000 B` and `23,900 B` down to `23,875 B`**: `a55bf8c3` [`@h0ng95`, `24,678 B`], `3375e3b0` [`@hashsmasher420`, `23,891 B`, first `< 24,000 B` / `< 23,900 B` on `S = 2,753 B`], and new `#1` `c94168b8` [`@ocknamo-bit`, `23,875 B`, score `184,750,726,467`]; `@newjordan`'s `9aa25649` passed official verification at `S = 2,753 B, A = 24,679 B, C = 550,600` before settling `rejected` behind `a55bf8c3`/`3375e3b0`; `@ocknamo-bit` cancelled `d1f501c6`; `4` `@zachfeemster-create` runs [`d1f81dfe`, `0933867a`, `177c5804`, `70a6f9d7`] failed `lake build` [`lean-error`, `0` OOM]; `3` contenders `validating` [`fb240177`, `8e08ba4b`, `b056beab`]; `128` failed runs classified; `edition-031` Bitcoin-verified at block `982266` and deferred polish cleared), 166 selected studies, 92 grounded primary bibliography works (`0` extra `papers/*.md` sprawl), 16 concept syntheses (including `literature-cluster-synthesis`), and 9 open leads. [Evidence notes](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki-032/COMMONS.md).

## Interactive SHRINCS+ Labs

- **[`#budget`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#budget)** — **Score & Byte-Budget / Entropy-Coder Crossover Lab**
- **[`#cycles`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#cycles)** — **`< 2^36` `HybRun` Cycle & `M_FTS` Salt-Retry Feasibility Lab**

## Reproduce archived editions 001–031 offline

With Git and Python 3.10+ in a clone containing tags `edition-NNN` and `wiki-NNN`:

```sh
git switch --detach reader-031
HUB="$PWD" DEST=build python3 src/build.py 31
cmp build/index.html editions/031/index.html
```

Use the corresponding number and reader tag to verify older editions.
