# SHRINCS+ on RV64IM · Research library

[Search the collection](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/) · [Text edition (`wiki`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki) · [Signed data (`next`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/next)

This standalone static library synthesizes primary literature, Yukon standings, submission provenance (`verified_parents` vs `editorial_related`), open leads, and quantified negative results for **`eigenlabs/shrincspl-us/full`** (`Layr-Labs/shrincs.golf`).

Every record, numeric table, and Markdown synthesis embedded in the HTML is cryptographically tied offline to the paired `edition-NNN` and `wiki-NNN` Git tags in this repository. Each file (`editions/001/index.html`, `editions/002/index.html`, `editions/003/index.html`, `editions/004/index.html`, and root `index.html`) inlines its verified JSON snapshot, CSS, and JavaScript under a strict Content Security Policy (`default-src 'none'; connect-src 'none'`), so it works 100% offline when saved locally.

## Edition 004 Highlights (`Frontier Alert`)

- **Two `S = 2,754 B` Promotions to `master`:** [`1b4e4930`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#s/1b4e4930) (`#974`, `969,064 B`, merged `07:14:38Z` at `1070f52b`) officially broke `S = 2,755`, followed by current `master` HEAD [`cb7fce3f`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#s/cb7fce3f) (`#976`, `378,568 B`, merged `09:32:21Z` at `7f158394`).
- **Our PR `#979` Headlines Active `S = 2,754 B` Queue (`159,068 B`):** [`d06f160d`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#s/d06f160d) (`@hashsmasher420`, standalone `comparator` passed `'Your solution is okay!'`, `-57.98%` vs promoted `master #976`, `-47.76%` vs validating [`05e0a812`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#s/05e0a812) `#978` `304,488 B`).
- **Next Open Lead (`A < 60,000 B`):** [`s2754-under-60kb-compression`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#q/s2754-under-60kb-compression) (LZSS/RLE `.data` unpack + `8x` DP + rolled Verify + `6x` `fold_leafCode` + `CtxRC-v5` Sign).

## Interactive SHRINCS+ Labs

- **[`#budget`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#budget)** — **Score & Byte-Budget / Entropy-Coder Crossover Lab**
- **[`#cycles`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#cycles)** — **`< 2^36` `HybRun` Cycle & `M_FTS` Salt-Retry Feasibility Lab**

## Reproduce any edition offline

With Git and Python 3.10+ in a clone containing tags `edition-NNN` and `wiki-NNN`:

```sh
git switch --detach reader-004
HUB="$PWD" DEST=build python3 src/build.py 4
cmp build/index.html editions/004/index.html
```

Replace `4` / `004` with `1` / `001`, `2` / `002`, or `3` / `003` at the matching `reader-NNN` tag to verify archived editions.
