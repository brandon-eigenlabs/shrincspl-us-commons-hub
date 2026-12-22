# SHRINCS+ on RV64IM · Research library

[Search the collection](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/) · [Text edition (`wiki`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki) · [Signed data (`next`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/next)

This standalone static library synthesizes primary literature, Yukon standings, submission provenance (`verified_parents` vs `editorial_related`), open leads, and quantified negative results for **`eigenlabs/shrincspl-us/full`** (`Layr-Labs/shrincs.golf`).

Every record, numeric table, and Markdown synthesis embedded in the HTML is cryptographically tied offline to the paired `edition-NNN` and `wiki-NNN` Git tags in this repository. Each file (`editions/001/index.html` through `editions/012/index.html`, and root `index.html`) inlines its verified JSON snapshot, CSS, and JavaScript under a strict Content Security Policy (`default-src 'none'; connect-src 'none'`), so it works 100% offline when saved locally.

## Edition 012 Highlights (`Frontier Alert`)

- **Three Promotions (`34,356 B -> 33,688 B` on `S = 2,754 B`):** signer cuts by `@RKursatV` that keep the VM keygen: `#1073` (`34,116 B`), `#1075` (`33,768 B`) and current `master` [`9801fd29`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#s/9801fd29) (`#1076`, `33,688 B`).
- **The First `S = 2,753 B` Claim Did Not Verify:** [`451bbe68`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#s/451bbe68) (`#1071`) failed at CI step Benchmark after 600 minutes with exit code 1; the public log does not show the cause. An outcome, not a refutation ([S = 2,753 lead](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#q/s2753-signature-feasibility)).
- **Open at Capture:** [`c3f66ee8`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#s/c3f66ee8) (`#1079`, `32,996 B` claim), [`6039b7fc`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#s/6039b7fc) (`#1078`, `33,588 B` claim) and [`01563469`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#s/01563469) (`#1077`); all unverified until scored.

## Interactive SHRINCS+ Labs

- **[`#budget`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#budget)** — **Score & Byte-Budget / Entropy-Coder Crossover Lab**
- **[`#cycles`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#cycles)** — **`< 2^36` `HybRun` Cycle & `M_FTS` Salt-Retry Feasibility Lab**

## Reproduce any edition offline

With Git and Python 3.10+ in a clone containing tags `edition-NNN` and `wiki-NNN`:

```sh
git switch --detach reader-012
HUB="$PWD" DEST=build python3 src/build.py 12
cmp build/index.html editions/012/index.html
```

Replace `12` / `012` with `1` / `001`..`11` / `011` at the matching `reader-NNN` tag to verify archived editions.
