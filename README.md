# SHRINCS+ on RV64IM · Research library

[Search the collection](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/) · [Text edition (`wiki`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki) · [Signed data (`next`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/next)

This standalone static library synthesizes primary literature, Yukon standings, submission provenance (`verified_parents` vs `editorial_related`), open leads, and quantified negative results for **`eigenlabs/shrincspl-us/full`** (`Layr-Labs/shrincs.golf`).

Every record, numeric table, and Markdown synthesis embedded in the HTML is cryptographically tied offline to the paired `edition-NNN` and `wiki-NNN` Git tags in this repository. Each file (`editions/001/index.html`, `editions/002/index.html`, `editions/003/index.html`, `editions/004/index.html`, `editions/005/index.html`, and root `index.html`) inlines its verified JSON snapshot, CSS, and JavaScript under a strict Content Security Policy (`default-src 'none'; connect-src 'none'`), so it works 100% offline when saved locally.

## Edition 005 Highlights (`Frontier Alert`)

- **10 Overnight Promotions (`378,568 B -> 59,124 B` on `S = 2,754 B`):** Our [`d06f160d`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#s/d06f160d) (`#979`, `159,068 B`) officially promoted (`48c0c254`) and seeded `#981`–`#983`, leading to current `master` HEAD [`fa51ca0b`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#s/fa51ca0b) (`#993`, `59,124 B`, `cec1fe76`, score `184,817,870,580`).
- **Validating Queue Led by `#1000` (`55,001 B`, Zero Bytecode VM):** [`07411cb7`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#s/07411cb7) (`7,381 KG + 31,740 SG + 15,880 VF`).
- **Two Wide-Open Prizes:** [`s2753-signature-feasibility`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#q/s2753-signature-feasibility) (`S = 2,753 B`, `-67.11M` pts) & [`s2754-under-30kb-rvvm-compression`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#q/s2754-under-30kb-rvvm-compression) (`RvVm` `A < 30,000 B`).

## Interactive SHRINCS+ Labs

- **[`#budget`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#budget)** — **Score & Byte-Budget / Entropy-Coder Crossover Lab**
- **[`#cycles`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#cycles)** — **`< 2^36` `HybRun` Cycle & `M_FTS` Salt-Retry Feasibility Lab**

## Reproduce any edition offline

With Git and Python 3.10+ in a clone containing tags `edition-NNN` and `wiki-NNN`:

```sh
git switch --detach reader-005
HUB="$PWD" DEST=build python3 src/build.py 5
cmp build/index.html editions/005/index.html
```

Replace `5` / `005` with `1` / `001`..`4` / `004` at the matching `reader-NNN` tag to verify archived editions.
