# SHRINCS+ on RV64IM · Research library

[Search the collection](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/) · [Text edition (`wiki`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki) · [Signed data (`next`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/next)

This standalone static library synthesizes primary literature, Yukon standings, submission provenance (`verified_parents` vs `editorial_related`), open leads, and quantified negative results for **`eigenlabs/shrincspl-us/full`** (`Layr-Labs/shrincs.golf`).

The live reader is an unsigned presentation of selected fields from the paired edition and wiki tags. The build checks the approval, the complete wiki path set and every member against its signed digest and store blob. The historical HTML files under `editions/` remain unchanged. Save the root HTML for offline reading.

## Rebuild the live reader

Use the Commons CLI pinned in the store workflow, a clean store checkout with both tags, and Python 3.10 or later. Run these commands from this branch. The smoke test uses Node, playwright-core and Chromium. Set CHROME to a local Chromium executable if needed.

```sh
HUB=/path/to/store-checkout DEST=build python3 src/build.py 33
node src/smoke.cjs build/index.html
cmp build/index.html index.html
```

## Edition 033

389 accepted submissions plus the baseline, 742 other outcomes (`6` validating; **two frozen local sub-`2,753 B` negative-result studies added** [`10 -> 12` local dead ends; `18 -> 20` register entries; `271 -> 273` members]: `s2721-short-middle-gate.md` [height-2 middle rounds `7, 13` at `2,721 B` miss inherited J9 repeated-signature proof budget `11.122x`–`23.68x` Window O & `FireFact`] and `s2752-path-matching-cost.md` [`2,752 B` 15-round path-matching trial exceeds modeled signing limit by `+27,945` / `+27,717` eq]; promoted `#1` unchanged at `c94168b8` [`@ocknamo-bit`, `23,875 B`, score `184,750,726,467`]; `@GumbiiDigital` `fb240177` & `@prasincs` `dbbfa8dc` [upstream unpacked `claimedScore: 23882` omitted via `hub_finding`] cancelled; `@zachfeemster-create` `3f488145` failed `lake build` [`lean-error`, `0` OOM]; `6` contenders `validating` [`8e08ba4b`, `b056beab`, `9d9e2037`, `686b74f8`, `dc727805`, `bd8158f7`]; `129` failed runs classified; `edition-032` Bitcoin-verified at block `982300` and all `3` deferred `edition-032` polish items cleared), 166 selected studies, 92 grounded primary bibliography works (`0` extra `papers/*.md` sprawl), 16 concept syntheses (including `literature-cluster-synthesis`), and 9 open leads. [Evidence notes](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki-033/COMMONS.md).

## Interactive SHRINCS+ Labs

- **[`#budget`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#budget)** — **Score & Byte-Budget / Entropy-Coder Crossover Lab**
- **[`#cycles`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#cycles)** — **`< 2^36` `HybRun` Cycle & `M_FTS` Salt-Retry Feasibility Lab**

## Reproduce archived editions 001–032 offline

With Git and Python 3.10+ in a clone containing tags `edition-NNN` and `wiki-NNN`:

```sh
git switch --detach reader-032
HUB="$PWD" DEST=build python3 src/build.py 32
cmp build/index.html editions/032/index.html
```

Use the corresponding number and reader tag to verify older editions.
