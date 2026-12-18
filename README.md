# SHRINCS+ on RV64IM · Research library

[Search the collection](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/) · [Text edition (`wiki`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki) · [Signed data (`next`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/next)

This standalone static library synthesizes primary literature, Yukon standings, submission provenance (`verified_parents` vs `editorial_related`), open leads, and quantified negative results for **`eigenlabs/shrincspl-us/full`** (`Layr-Labs/shrincs.golf`).

Every record, numeric table, and Markdown synthesis embedded in the HTML is cryptographically tied offline to the paired `edition-NNN` and `wiki-NNN` Git tags in this repository. Each file (`editions/001/index.html`, `editions/002/index.html`, `editions/003/index.html`, `editions/004/index.html`, `editions/005/index.html`, `editions/006/index.html`, `editions/007/index.html`, and root `index.html`) inlines its verified JSON snapshot, CSS, and JavaScript under a strict Content Security Policy (`default-src 'none'; connect-src 'none'`), so it works 100% offline when saved locally.

## Edition 007 Highlights (`Frontier Alert`)

- **Three Overnight Promotions (`51,428 B -> 47,089 B` on `S = 2,754 B`):** `#1008` (`47,925 B`), `#1014` (`47,917 B`) and current `master` HEAD [`1faf5c68`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#s/1faf5c68) (`#1016`, `@ty-perbole`, `47,089 B` = `7,381 KG + 28,604 SG + 11,104 VF`, `0ae5c0e9`, score `184,817,858,545`).
- **Verified, Not Promoted:** `#1015` (`bdb12409`, `47,693 B`, superseded) and our [`dff842df`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#s/dff842df) (`#1017`, `47,525 B`, rejected because `#1016` promoted first).
- **Open Queue Led by Our `#1022` (`45,665 B` claimed, Zero Bytecode VM):** [`14d5b6b5`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#s/14d5b6b5), then `#1021` (`46,021 B`), `#1020` (`46,113 B`) and `#1018` (`46,681 B`), all unverified and built on `#1016`.
- **Prizes:** [`s2753-signature-feasibility`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#q/s2753-signature-feasibility) and [`s2754-under-30kb-rvvm-compression`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#q/s2754-under-30kb-rvvm-compression) remain open.

## Interactive SHRINCS+ Labs

- **[`#budget`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#budget)** — **Score & Byte-Budget / Entropy-Coder Crossover Lab**
- **[`#cycles`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#cycles)** — **`< 2^36` `HybRun` Cycle & `M_FTS` Salt-Retry Feasibility Lab**

## Reproduce any edition offline

With Git and Python 3.10+ in a clone containing tags `edition-NNN` and `wiki-NNN`:

```sh
git switch --detach reader-007
HUB="$PWD" DEST=build python3 src/build.py 7
cmp build/index.html editions/007/index.html
```

Replace `7` / `007` with `1` / `001`..`6` / `006` at the matching `reader-NNN` tag to verify archived editions.
