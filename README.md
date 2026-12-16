# SHRINCS+ on RV64IM · Research library

[Search the collection](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/) · [Text edition (`wiki`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki) · [Signed data (`next`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/next)

This standalone static library synthesizes primary literature, Yukon standings, submission provenance (`verified_parents` vs `editorial_related`), open leads, and quantified negative results for **`eigenlabs/shrincspl-us/full`** (`Layr-Labs/shrincs.golf`).

Every record, numeric table, and Markdown synthesis embedded in the HTML is cryptographically tied offline to the paired `edition-NNN` and `wiki-NNN` Git tags in this repository. Each file (`editions/001/index.html`, `editions/002/index.html`, `editions/003/index.html`, and root `index.html`) inlines its verified JSON snapshot, CSS, and JavaScript under a strict Content Security Policy (`default-src 'none'; connect-src 'none'`), so it works 100% offline when saved locally.

## Edition 003 Highlights (`Frontier Alert`)

- **`S = 2,754 B` Accepted (`queued`):** [`1b4e4930`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#s/1b4e4930) (`#974`, `969,064 B`, `544,857` verify cycles <= `550,800`).
- **First Sub-18,000 B Tree (`S = 2,755 B`):** [`c5cea5eb`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#s/c5cea5eb) (`#975`, `17,961 B`, validating).
- **`S = 2,754 B` Compression Lead (`-572,944 B`):** [`s2754-prime-salt-3tier-fold`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#q/s2754-prime-salt-3tier-fold) (`969,064 -> 396,120 B`).

## Interactive SHRINCS+ Labs

- **[`#budget`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#budget)** — **Score & Byte-Budget / Entropy-Coder Crossover Lab**
- **[`#cycles`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#cycles)** — **`< 2^36` `HybRun` Cycle & `M_FTS` Salt-Retry Feasibility Lab**

## Reproduce any edition offline

With Git and Python 3.10+ in a clone containing tags `edition-NNN` and `wiki-NNN`:

```sh
git switch --detach reader-003
HUB="$PWD" DEST=build python3 src/build.py 3
cmp build/index.html editions/003/index.html
```

Replace `3` / `003` with `1` / `001` or `2` / `002` at the matching `reader-NNN` tag to verify archived editions.
