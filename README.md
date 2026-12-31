# SHRINCS+ on RV64IM · Research library

[Search the collection](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/) · [Text edition (`wiki`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki) · [Signed data (`next`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/next)

This standalone static library synthesizes primary literature, Yukon standings, submission provenance (`verified_parents` vs `editorial_related`), open leads, and quantified negative results for **`eigenlabs/shrincspl-us/full`** (`Layr-Labs/shrincs.golf`).

The live reader is an unsigned presentation of selected fields from the paired edition and wiki tags. The build checks the approval, the complete wiki path set and every member against its signed digest and store blob. The historical HTML files under `editions/` remain unchanged. Save the root HTML for offline reading.

## Rebuild the live reader

Use the Commons CLI pinned in the store workflow, a clean store checkout with both tags, and Python 3.10 or later. Run these commands from this branch. The smoke test uses Node, playwright-core and Chromium. Set CHROME to a local Chromium executable if needed.

```sh
HUB=/path/to/store-checkout DEST=build python3 src/build.py 34
node src/smoke.cjs build/index.html
cmp build/index.html index.html
```

## Edition 034

392 accepted submissions plus the baseline, 747 other outcomes (`5` validating; **three consecutive `S = 2,753 B` promotions drove `#1` below `23,800 B` and `23,700 B`** [`9d9e2037` `@GumbiiDigital` `23,843 B`, `b056beab` `@ocknamo-bit` `23,803 B`, and new `#1` `dc727805` `@hashsmasher420` `23,695 B`, score `184,750,726,287`]; **layered-ring negative closures & open zero-MC certified `S = 2,752 B` build lead recorded** [`12 -> 13` local dead ends; `20 -> 21` register entries; `273 -> 277` members; `s2721-global-sum-ring-arbitrage.md` closes single-global-sum `2,721 B`, modeled inherited `174`-bit `join_fields` rings `D = 44..46`, `85`/`84` upper-chain cuts, and evaluated decoupled `D in {43, 44, 45}` rings `2,705`–`2,737 B` within the `Paired2753` `J9` / `Next60Num` proof envelope, while `leads/s2753-signature-feasibility.md` documents the decoupled `12`-block `D = 46` `B12_4x10_3_2_W2201` + `2752_canC_10_3_10` `S = 2,752 B` build lead — mathematical & Python/C++-verified only, not yet formalized in Lean 4 or built into a live submission]; `8e08ba4b` [`23,882 B`] and `686b74f8` [`23,863 B`] verified & settled `rejected`; `4` `@zachfeemster-create` runs failed `lake build` in `VfReloc.lean` [`lean-error`, `0` OOM]; `5` contenders `validating` [`d9916584`, `5db344de`, `660909c8`, `96ad78b9`, `d674564f`]; `133` failed runs classified; `edition-033` Bitcoin-verified at block `982337` and deferred `edition-033` polish cleared), 169 selected studies, 92 grounded primary bibliography works (`0` extra `papers/*.md` sprawl), 16 concept syntheses (including `literature-cluster-synthesis`), and 9 open leads. [Evidence notes](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki-034/COMMONS.md).

## Interactive SHRINCS+ Labs

- **[`#budget`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#budget)** — **Score & Byte-Budget / Entropy-Coder Crossover Lab**
- **[`#cycles`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#cycles)** — **`< 2^36` `HybRun` Cycle & `M_FTS` Salt-Retry Feasibility Lab**

## Reproduce archived editions 001–033 offline

With Git and Python 3.10+ in a clone containing tags `edition-NNN` and `wiki-NNN`:

```sh
git switch --detach reader-033
HUB="$PWD" DEST=build python3 src/build.py 33
cmp build/index.html editions/033/index.html
```

Use the corresponding number and reader tag to verify older editions.
