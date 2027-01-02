# SHRINCS+ on RV64IM · Research library

[Search the collection](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/) · [Text edition (`wiki`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki) · [Signed data (`next`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/next)

This standalone static library synthesizes primary literature, Yukon standings, submission provenance (`verified_parents` vs `editorial_related`), open leads, and quantified negative results for **`eigenlabs/shrincspl-us/full`** (`Layr-Labs/shrincs.golf`).

The live reader is an unsigned presentation of selected fields from the paired edition and wiki tags. The build checks the approval, the complete wiki path set and every member against its signed digest and store blob. The historical HTML files under `editions/` remain unchanged. Save the root HTML for offline reading.

## Rebuild the live reader

Use the Commons CLI pinned in the store workflow, a clean store checkout with both tags, and Python 3.10 or later. Run these commands from this branch. The smoke test uses Node, playwright-core and Chromium. Set CHROME to a local Chromium executable if needed.

```sh
HUB=/path/to/store-checkout DEST=build python3 src/build.py 43
node src/smoke.cjs build/index.html
cmp build/index.html index.html
```

## Edition 043

408 accepted submissions plus the baseline, 766 other outcomes (`6` validating; **`Linden` `9bdfa959` remains promoted `#1` at `S = 2,746 B`, `A = 1,180,392 B`, `C = 549,200` [`0` slack], score `184,282,120,936`**; `+1` officially verified rejection [`f13c02e7` `@prasincs`, `S = 2,747 B, A = 1,052,952 B, C = 531,484`, score `184,349,102,360` -> `234`], `+1` failure audited & classified [`7d679a9b` `@zachfeemster-create`, `lean-error` `CamusA156/Signer/PassageCoordinates.lean:500:62`, run `53212610949` -> `135/135` failed logs classified, `46` `lean-error`], `+7` cancellations [`6ba8053f`, `6dff4994`, `6de05f69`, `f16f1545`, `008decd6`, `ec4f4978`, `cb3f6d5b` -> `391`], and `6` active `validating` contenders spanning `S = 2,746..2,740 B` [`8dda8cf8`, `755ee87c`, `d6e1d4c4`, `717d5968`, `ee2a8374`, `74fe2107`], all strictly unverified at capture; `edition-042` Bitcoin-verified at block `982681` [`23fde160...`, `34` confirmations vs tip `982714`, commit `8ac65745`, CI `53249666653` green]; all `9` leads and contract/chronicle pages updated for the `6`-contender queue; both deferred `edition-042` polish items cleared; `562` cumulative unique non-404 attribution records checked [`0` accepted edges]), 185 selected studies, 92 grounded primary bibliography works (`0` extra `papers/*.md` sprawl), 16 concept syntheses (including `literature-cluster-synthesis`), 9 open leads, and 13 local dead-end studies (`21` register entries). [Evidence notes](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki-043/COMMONS.md).

## Interactive SHRINCS+ Labs

- **[`#budget`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#budget)** — **Score & Byte-Budget / Entropy-Coder Crossover Lab**
- **[`#cycles`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#cycles)** — **`< 2^36` `HybRun` Cycle & `M_FTS` Salt-Retry Feasibility Lab**

## Reproduce archived editions 001–042 offline

With Git and Python 3.10+ in a clone containing tags `edition-NNN` and `wiki-NNN`:

```sh
git switch --detach reader-042
HUB="$PWD" DEST=build python3 src/build.py 42
cmp build/index.html editions/042/index.html
```

Use the corresponding number and reader tag to verify older editions.
