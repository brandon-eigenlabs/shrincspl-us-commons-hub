# SHRINCS+ on RV64IM · Research library

[Search the collection](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/) · [Text edition (`wiki`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki) · [Signed data (`next`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/next)

This standalone static library synthesizes primary literature, Yukon standings, submission provenance (`verified_parents` vs `editorial_related`), open leads, and quantified negative results for **`eigenlabs/shrincspl-us/full`** (`Layr-Labs/shrincs.golf`).

The live reader is an unsigned presentation of selected fields from the paired edition and wiki tags. The build checks the approval, the complete wiki path set and every member against its signed digest and store blob. The historical HTML files under `editions/` remain unchanged. Save the root HTML for offline reading.

## Rebuild the live reader

Use the Commons CLI pinned in the store workflow, a clean store checkout with both tags, and Python 3.10 or later. Run these commands from this branch. The smoke test uses Node, playwright-core and Chromium. Set CHROME to a local Chromium executable if needed.

```sh
HUB=/path/to/store-checkout DEST=build python3 src/build.py 42
node src/smoke.cjs build/index.html
cmp build/index.html index.html
```

## Edition 042

408 accepted submissions plus the baseline, 755 other outcomes (`4` validating; **first `Birch` signer compression `86d9d374` [`@patternrecognition9-del`, `S = 2,747 B, A = 425,664 B` (`-744,752 B` / `-63.6%` aggregate / `-78.5%` signer vs `e33024db`), `C = 531,484`, score `184,348,475,072`, `promoted-commit-verified` `7,616 KG + 203,892 SG + 214,156 VF`; `declaration: not_provided`] and third sub-`2,753 B` breakthrough — NEW `#1` `S = 2,746 B` `Linden` `9bdfa959` [`@kasimir47`, `S = 2,746 B` (`21,968` bits), `A = 1,180,392 B`, `C = 549,200` (`0` slack), `<= 2,252` verify compressions (`0` slack), score `184,282,120,936`, `promoted-commit-verified` `7,616 KG + 954,192 SG + 218,584 VF`; `2` pending declared deps `e33024db` & `2567ed4a`]**; `+0` rejections [`233`], `+1` cancellation [`1c82e122` `@RKursatV` -> `384`], `+1` failure [`7a2e9a11` `@zachfeemster-create`, `lean-error` `SliceAll.lean:445:56`, run `53183764756`; `134/134` failed logs classified], and `4` contenders `validating` [`f13c02e7`, `6ba8053f`, `8dda8cf8` `@kasimir47` `Poplar` note-claiming `S = 2,745 B`, `6dff4994` `@RKursatV` compact `Linden`, unverified]; `edition-041` Bitcoin-verified at block `982651` [`ac3779c7...`, `26` confirmations]; all `9` leads and contract overview updated for the `S = 2,746 B` regime; all four deferred `edition-041` polish items cleared; `560` cumulative unique non-404 attribution records checked [`0` accepted edges]), 185 selected studies, 92 grounded primary bibliography works (`0` extra `papers/*.md` sprawl), 16 concept syntheses (including `literature-cluster-synthesis`), 9 open leads, and 13 local dead-end studies (`21` register entries). [Evidence notes](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki-042/COMMONS.md).

## Interactive SHRINCS+ Labs

- **[`#budget`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#budget)** — **Score & Byte-Budget / Entropy-Coder Crossover Lab**
- **[`#cycles`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#cycles)** — **`< 2^36` `HybRun` Cycle & `M_FTS` Salt-Retry Feasibility Lab**

## Reproduce archived editions 001–041 offline

With Git and Python 3.10+ in a clone containing tags `edition-NNN` and `wiki-NNN`:

```sh
git switch --detach reader-041
HUB="$PWD" DEST=build python3 src/build.py 41
cmp build/index.html editions/041/index.html
```

Use the corresponding number and reader tag to verify older editions.
