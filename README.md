# SHRINCS+ on RV64IM · Research library

[Search the collection](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/) · [Text edition (`wiki`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki) · [Signed data (`next`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/next)

This standalone static library synthesizes primary literature, Yukon standings, submission provenance (`verified_parents` vs `editorial_related`), open leads, and quantified negative results for **`eigenlabs/shrincspl-us/full`** (`Layr-Labs/shrincs.golf`).

Every record, numeric table, and Markdown synthesis embedded in the HTML is cryptographically tied offline to the paired `edition-NNN` and `wiki-NNN` Git tags in this repository. Each file (`editions/001/index.html` through `editions/010/index.html`, and root `index.html`) inlines its verified JSON snapshot, CSS, and JavaScript under a strict Content Security Policy (`default-src 'none'; connect-src 'none'`), so it works 100% offline when saved locally.

## Edition 010 Highlights (`Frontier Alert`)

- **Eight Promotions (`45,001 B -> 41,350 B` on `S = 2,754 B`):** `#1030` (`44,933 B`), `#1032` (`44,881 B`), `#1038` (`43,781 B`), `#1040` (`43,657 B`), `#1041` (`43,246 B`), `#1043` (`41,986 B`), `#1044` (`41,546 B`) and current `master` [`f97dd127`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#s/f97dd127) (`#1046`, `@prasincs`, `41,350 B` = `7,114 KG + 24,596 SG + 9,640 VF`).
- **First Bytecode VM on `S = 2,754 B` (validating):** our [`3d223292`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#s/3d223292) (`#1048`, `39,576 B` claimed): a `150`-word interpreter plus a `2,624 B` packed guest replaces the `7,305 B` native key generator, proved in Lean with no hypotheses ([KgVm concept](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#c/harvard-kgvm-sgvm-architecture)).
- **Whole-Signer VM Is NO-GO (our analysis, not a submission):** signing is bounded only by `cycles < 2^36` and the signer's proven worst case is already 91% of it, so a VM with ~24x overhead would be 4-9x over ([negative result](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#n/s2754-whole-signer-vm-cycle-nogo)). A cold-code hybrid (`~-6.5 KB`) remains open.
- **Open Queue:** lowest claim [`979dcf0d`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#s/979dcf0d) (`#1050`, `@RKursatV`, `39,264 B`, native), then `#1048` (`39,576 B`), `#1053` (`40,106 B`) and `#1047` (`41,338 B`); all unverified until scored.

## Interactive SHRINCS+ Labs

- **[`#budget`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#budget)** — **Score & Byte-Budget / Entropy-Coder Crossover Lab**
- **[`#cycles`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#cycles)** — **`< 2^36` `HybRun` Cycle & `M_FTS` Salt-Retry Feasibility Lab**

## Reproduce any edition offline

With Git and Python 3.10+ in a clone containing tags `edition-NNN` and `wiki-NNN`:

```sh
git switch --detach reader-010
HUB="$PWD" DEST=build python3 src/build.py 10
cmp build/index.html editions/010/index.html
```

Replace `10` / `010` with `1` / `001`..`9` / `009` at the matching `reader-NNN` tag to verify archived editions.
