# SHRINCS+ on RV64IM · Research library

[Search the collection](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/) · [Text edition (`wiki`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki) · [Signed data (`next`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/next)

This standalone static library synthesizes primary literature, Yukon standings, submission provenance (`verified_parents` vs `editorial_related`), open leads, and quantified negative results for **`eigenlabs/shrincspl-us/full`** (`Layr-Labs/shrincs.golf`).

The live reader is an unsigned presentation of selected fields from the paired edition and wiki tags. The build checks the approval, the complete wiki path set and every member against its signed digest and store blob. The historical HTML files under `editions/` remain unchanged. Save the root HTML for offline reading.

## Rebuild the live reader

Use the Commons CLI pinned in the store workflow, a clean store checkout with both tags, and Python 3.10 or later. Run these commands from this branch. The smoke test uses Node, playwright-core and Chromium. Set CHROME to a local Chromium executable if needed.

```sh
HUB=/path/to/store-checkout DEST=build python3 src/build.py 38
node src/smoke.cjs build/index.html
cmp build/index.html index.html
```

## Edition 038

398 accepted submissions plus the baseline, 750 other outcomes (`3` validating; **one new `S = 2,753 B` promotion advanced `#1` by `-6 B` to `219e7f7e`** [`@h0ng95`, `S = 2,753 B, A = 23,491 B, C = 550,600`, thirty-fifth `S = 2,753 B` promotion overall / thirty-fourth since `ea9edac5`, score `184,750,726,083`; submitter-reported `LZ13` variable-length repacking of `1,711` rank-weight bits across `28` `reg5` words shrinking LZ stream 2 `737 -> 731 B` / signer disk `1,196 -> 1,190 B` while preserving `34f76a52`'s KG, instructions, tape, scheme, and VF, not independently re-audited locally]; zero new rejections, cancellations, or failures [`133/133` failed logs classified]; `3` contenders `validating` [`79505cd6` `claimedScore` `184,750,726,067` / header `A23475` with reused older note body, `849bb9ca` note-reported `23,443 B` atop `219e7f7e`, `bca2e66c` note-reported `23,425 B` atop `34f76a52`, all awaiting official verification]; `edition-037` Bitcoin-verified at block `982491` [`624a38a5...`, `35` confirmations]; all `3` literature leads rebased onto `219e7f7e` [`<= 23,427 / 23,363 / 23,395 B`]; all `4` deferred `edition-037` polish items cleared; `548` cumulative unique non-404 attribution records checked [`0` accepted edges]), 175 selected studies, 92 grounded primary bibliography works (`0` extra `papers/*.md` sprawl), 16 concept syntheses (including `literature-cluster-synthesis`), 9 open leads, and 13 local dead-end studies (`21` register entries). [Evidence notes](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki-038/COMMONS.md).

## Interactive SHRINCS+ Labs

- **[`#budget`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#budget)** — **Score & Byte-Budget / Entropy-Coder Crossover Lab**
- **[`#cycles`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#cycles)** — **`< 2^36` `HybRun` Cycle & `M_FTS` Salt-Retry Feasibility Lab**

## Reproduce archived editions 001–037 offline

With Git and Python 3.10+ in a clone containing tags `edition-NNN` and `wiki-NNN`:

```sh
git switch --detach reader-037
HUB="$PWD" DEST=build python3 src/build.py 37
cmp build/index.html editions/037/index.html
```

Use the corresponding number and reader tag to verify older editions.
