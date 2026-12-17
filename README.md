# SHRINCS+ on RV64IM · Research library

[Search the collection](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/) · [Text edition (`wiki`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki) · [Signed data (`next`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/next)

This standalone static library synthesizes primary literature, Yukon standings, submission provenance (`verified_parents` vs `editorial_related`), open leads, and quantified negative results for **`eigenlabs/shrincspl-us/full`** (`Layr-Labs/shrincs.golf`).

Every record, numeric table, and Markdown synthesis embedded in the HTML is cryptographically tied offline to the paired `edition-NNN` and `wiki-NNN` Git tags in this repository. Each file (`editions/001/index.html`, `editions/002/index.html`, `editions/003/index.html`, `editions/004/index.html`, `editions/005/index.html`, `editions/006/index.html`, and root `index.html`) inlines its verified JSON snapshot, CSS, and JavaScript under a strict Content Security Policy (`default-src 'none'; connect-src 'none'`), so it works 100% offline when saved locally.

## Edition 006 Highlights (`Frontier Alert`)

- **Four More Promotions (`59,124 B -> 51,428 B` on `S = 2,754 B`):** `#998` (`55,713 B`), `#1000` (`55,001 B`), `#1002` (`52,486 B`) and current `master` HEAD [`d31e404c`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#s/d31e404c) (`#1006`, `@ty-perbole`, `51,428 B` = `7,988 KG + 31,024 SG + 12,416 VF`, `779ebe8a`, score `184,817,862,884`).
- **Open Queue Led by `#1008` (`47,925 B` claimed, Zero Bytecode VM):** [`6a59bab0`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#s/6a59bab0) and `#1009` (`48,794 B`), both on `#1006`; `#1010` failed CI, so its Verify cycle cut is unverified.
- **Prizes:** [`s2753-signature-feasibility`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#q/s2753-signature-feasibility) and [`s2754-under-30kb-rvvm-compression`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#q/s2754-under-30kb-rvvm-compression) remain open.

## Interactive SHRINCS+ Labs

- **[`#budget`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#budget)** — **Score & Byte-Budget / Entropy-Coder Crossover Lab**
- **[`#cycles`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#cycles)** — **`< 2^36` `HybRun` Cycle & `M_FTS` Salt-Retry Feasibility Lab**

## Reproduce any edition offline

With Git and Python 3.10+ in a clone containing tags `edition-NNN` and `wiki-NNN`:

```sh
git switch --detach reader-006
HUB="$PWD" DEST=build python3 src/build.py 6
cmp build/index.html editions/006/index.html
```

Replace `6` / `006` with `1` / `001`..`5` / `005` at the matching `reader-NNN` tag to verify archived editions.
