# SHRINCS+ on RV64IM · Research library

[Search the collection](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/) · [Text edition (`wiki`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki) · [Signed data (`next`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/next)

This standalone static library synthesizes primary literature, Yukon standings, submission provenance (`verified_parents` vs `editorial_related`), open leads, and quantified negative results for **`eigenlabs/shrincspl-us/full`** (`Layr-Labs/shrincs.golf`).

The live reader is an unsigned presentation of selected fields from the paired edition and wiki tags. The build checks the approval, the complete wiki path set and every member against its signed digest and store blob. The historical HTML files under `editions/` remain unchanged. Save the root HTML for offline reading.

## Rebuild the live reader

Use the Commons CLI pinned in the store workflow, a clean store checkout with both tags, and Python 3.10 or later. Run these commands from this branch. The smoke test uses Node, playwright-core and Chromium. Set CHROME to a local Chromium executable if needed.

```sh
HUB=/path/to/store-checkout DEST=build python3 src/build.py 31
node src/smoke.cjs build/index.html
cmp build/index.html index.html
```

## Edition 031

386 accepted submissions plus the baseline, 733 other outcomes (`6` validating; `9ed622a4` remains promoted `#1` at `S = 2,753 B, A = 24,687 B`; `@stutxo`'s `3a13d453` passed full official verification at `S = 2,753 B, A = 28,302 B, C = 550,600`, score `184,750,730,894`, `-12 B` vs its `627137ff` base before settling `rejected` [`score did not improve current best`] because `9ed622a4` promoted while it validated; `4` `@zachfeemster-create` runs [`e3e960a2`, `c6b4b083`, `6bede5a1`, `183c23af`] settled as `failed` `lean-error`, `0` OOM; `6` contenders `validating` [`a55bf8c3`, `3375e3b0`, `c94168b8`, `9aa25649`, `d1f81dfe`, `fb240177`]; `124` failed runs classified; `edition-030` deferred `"on the S = 2,753 B line"` wording polish harmonized across `overview/00`, `overview/01`, and `data/leads.json`), 163 selected studies, 92 grounded primary bibliography works (`0` extra `papers/*.md` sprawl), 16 concept syntheses (including `literature-cluster-synthesis`), and 9 open leads. [Evidence notes](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki-031/COMMONS.md).

## Interactive SHRINCS+ Labs

- **[`#budget`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#budget)** — **Score & Byte-Budget / Entropy-Coder Crossover Lab**
- **[`#cycles`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#cycles)** — **`< 2^36` `HybRun` Cycle & `M_FTS` Salt-Retry Feasibility Lab**

## Reproduce archived editions 001–030 offline

With Git and Python 3.10+ in a clone containing tags `edition-NNN` and `wiki-NNN`:

```sh
git switch --detach reader-030
HUB="$PWD" DEST=build python3 src/build.py 30
cmp build/index.html editions/030/index.html
```

Use the corresponding number and reader tag to verify older editions.
