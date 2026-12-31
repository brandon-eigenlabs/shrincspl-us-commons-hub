# SHRINCS+ on RV64IM · Research library

[Search the collection](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/) · [Text edition (`wiki`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki) · [Signed data (`next`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/next)

This standalone static library synthesizes primary literature, Yukon standings, submission provenance (`verified_parents` vs `editorial_related`), open leads, and quantified negative results for **`eigenlabs/shrincspl-us/full`** (`Layr-Labs/shrincs.golf`).

The live reader is an unsigned presentation of selected fields from the paired edition and wiki tags. The build checks the approval, the complete wiki path set and every member against its signed digest and store blob. The historical HTML files under `editions/` remain unchanged. Save the root HTML for offline reading.

## Rebuild the live reader

Use the Commons CLI pinned in the store workflow, a clean store checkout with both tags, and Python 3.10 or later. Run these commands from this branch. The smoke test uses Node, playwright-core and Chromium. Set CHROME to a local Chromium executable if needed.

```sh
HUB=/path/to/store-checkout DEST=build python3 src/build.py 37
node src/smoke.cjs build/index.html
cmp build/index.html index.html
```

## Edition 037

397 accepted submissions plus the baseline, 749 other outcomes (`2` validating; **two new `S = 2,753 B` promotions advanced `#1` by `-162 B` through `dd813227`** [`@ocknamo-bit`, `A = 23,567 B`, first promoted `< 23,600 B`, score `184,750,726,159`; submitter-reported merge of `dc727805` + `b056beab` + `5db344de`] **to `34f76a52`** [`@proofofhardness-a11y`, `S = 2,753 B, A = 23,497 B, C = 550,600`, first promoted `< 23,500 B` overall and first `< 14,500 B` signer, score `184,750,726,089`; submitter-reported `10 B` disk shrink `1,206 -> 1,196 B`, `12 B` constant-enabled dead-word removal, and `48 B` `8`-helper outlining spending `660909c8`'s `81/44` relocation cycle slack up to `68.18B = 99.2%` of `2^36`, plus build-phase unused-declaration slimming, not independently re-audited locally]; zero new rejections or failures [`133/133` failed logs classified]; `+2` submitter cancellations [`73b99380`, `99450958`]; `2` new contenders `validating` [`219e7f7e` note-reported `23,491 B` `LZ13` stream-2 rank-bit repacking, `79505cd6` `claimedScore` `184,750,726,067` / header `A23475` with reused older note body, both awaiting official verification]; `edition-036` Bitcoin-verified at block `982440` [`99febe25...`, `47` confirmations]; all `3` literature leads rebased onto `34f76a52` [`<= 23,433 / 23,369 / 23,401 B`]; deferred `edition-036` polish cleared; `547` cumulative unique non-404 attribution records checked [`0` accepted edges]), 174 selected studies, 92 grounded primary bibliography works (`0` extra `papers/*.md` sprawl), 16 concept syntheses (including `literature-cluster-synthesis`), 9 open leads, and 13 local dead-end studies (`21` register entries). [Evidence notes](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki-037/COMMONS.md).

## Interactive SHRINCS+ Labs

- **[`#budget`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#budget)** — **Score & Byte-Budget / Entropy-Coder Crossover Lab**
- **[`#cycles`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#cycles)** — **`< 2^36` `HybRun` Cycle & `M_FTS` Salt-Retry Feasibility Lab**

## Reproduce archived editions 001–036 offline

With Git and Python 3.10+ in a clone containing tags `edition-NNN` and `wiki-NNN`:

```sh
git switch --detach reader-036
HUB="$PWD" DEST=build python3 src/build.py 36
cmp build/index.html editions/036/index.html
```

Use the corresponding number and reader tag to verify older editions.
