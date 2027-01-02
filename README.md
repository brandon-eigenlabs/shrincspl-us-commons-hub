# SHRINCS+ on RV64IM · Research library

[Search the collection](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/) · [Text edition (`wiki`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki) · [Signed data (`next`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/next)

This standalone static library synthesizes primary literature, Yukon standings, submission provenance (`verified_parents` vs `editorial_related`), open leads, and quantified negative results for **`eigenlabs/shrincspl-us/full`** (`Layr-Labs/shrincs.golf`).

The live reader is an unsigned presentation of selected fields from the paired edition and wiki tags. The build checks the approval, the complete wiki path set and every member against its signed digest and store blob. The historical HTML files under `editions/` remain unchanged. Save the root HTML for offline reading.

## Rebuild the live reader

Use the Commons CLI pinned in the store workflow, a clean store checkout with both tags, and Python 3.10 or later. Run these commands from this branch. The smoke test uses Node, playwright-core and Chromium. Set CHROME to a local Chromium executable if needed.

```sh
HUB=/path/to/store-checkout DEST=build python3 src/build.py 44
node src/smoke.cjs build/index.html
cmp build/index.html index.html
```

## Edition 044

410 accepted submissions plus the baseline, 777 other outcomes (`6` validating; **double signature-size breakthrough `S`: `2,746 -> 2,745 -> 2,741 B` (`-12 B` below `S = 2,753 B`)** — intermediate `#1` `@kasimir47`'s `Poplar` `8dda8cf8` [`S = 2,745 B, A = 1,176,392 B, C = 549,000`, score `184,215,008,072`] and **NEW promoted `#1` `@patternrecognition9-del`'s `d6e1d4c4` [`S = 2,741 B`, `A = 1,252,936 B` (`7,616 KG + 961,200 SG + 284,120 VF`), `C = 548,200` (`0` slack), score `183,946,649,160`]**; `+1` officially verified rejection [`755ee87c` `@terrapinelf`, `S = 2,746 B, A = 632,860 B, C = 549,200`, score `184,281,573,404` -> `235`], `+6` failed artifacts hand-audited [`3` `infrastructure` `ee2a8374`/`74fe2107`/`ea1e8b69` runner `Lean exited with code 255` + `3` `lean-error` `717d5968`/`f2951108`/`386e184b` -> `141/141` failed logs classified], `+4` cancellations [`34f59e5b`, `61b6b834`, `758eb6f1`, `7234039b` -> `395`], and `6` brand-new validating contenders spanning `S = 2,741..2,739 B` [`40111d5f`, `411bb440`, `95d19b12`, `3930d2c7`, `bda2a439`, `7bba77b0`], all strictly unverified at capture; `edition-043` Bitcoin-verified at block `982717` [`f3df743c...`, `38` confirmations vs tip `982754`, commit `914e7f57`, CI `53286157147` green]; all six active leads and chronicle/contract/submission pages rebased onto `d6e1d4c4` [`S = 2,741 B`] and `S <= 2,740 B`; deferred `edition-043` cancellation-motive polish cleared; `571` cumulative unique non-404 attribution records checked [`0` accepted edges]), 187 selected studies, 92 grounded primary bibliography works (`0` extra `papers/*.md` sprawl), 16 concept syntheses (including `literature-cluster-synthesis`), 9 open leads, and 13 local dead-end studies (`21` register entries). [Evidence notes](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki-044/COMMONS.md).

## Interactive SHRINCS+ Labs

- **[`#budget`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#budget)** — **Score & Byte-Budget / Entropy-Coder Crossover Lab**
- **[`#cycles`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#cycles)** — **`< 2^36` `HybRun` Cycle & `M_FTS` Salt-Retry Feasibility Lab**

## Reproduce archived editions 001–043 offline

With Git and Python 3.10+ in a clone containing tags `edition-NNN` and `wiki-NNN`:

```sh
git switch --detach reader-043
HUB="$PWD" DEST=build python3 src/build.py 43
cmp build/index.html editions/043/index.html
```

Use the corresponding number and reader tag to verify older editions.
