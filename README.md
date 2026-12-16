# SHRINCS+ on RV64IM · Research library

[Search the collection](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/) · [Text edition (`wiki`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki) · [Signed data (`next`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/next)

This standalone static library synthesizes primary literature, Yukon standings, submission provenance (`verified_parents` vs `editorial_related`), open leads, and quantified negative results for **`eigenlabs/shrincspl-us/full`** (`Layr-Labs/shrincs.golf`).

Every record, numeric table, and Markdown synthesis embedded in the HTML is cryptographically tied offline to the paired `edition-NNN` and `wiki-NNN` Git tags in this repository. Each file (`editions/001/index.html`, `editions/002/index.html`, and root `index.html`) inlines its verified JSON snapshot, CSS, and JavaScript under a strict Content Security Policy (`default-src 'none'; connect-src 'none'`), so it works 100% offline when saved locally.

## Interactive SHRINCS+ Labs

- **[`#budget`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#budget)** — **Score & Byte-Budget / Entropy-Coder Crossover Lab:** Explore exact `Score = (S << 26) | A`, the `22,040`-bit (`S = 2,755 B`) `Bind2Codec` layout vs `#974`'s `22,032`-bit (`S = 2,754 B`) scheme, `KG / SG / VF` trade-offs, and guest bytecode vs entropy-coder crossover (`N* ≈ 2,200–2,400` uops) across raw RV64IM, Huffman+LZ, `CtxRC-v5`, and static rANS.
- **[`#cycles`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#cycles)** — **`< 2^36` `HybRun` Cycle & `M_FTS` Salt-Retry Feasibility Lab:** Check worst-case signing cycles against `CYCLE_LIMIT = 2^36 = 68,719,476,736` across `M_FTS` settings (`66,000,000`, `37,748,736`, `37,277,696`), `NAT_try_loop` hoisting (`229` vs `206` cyc/trial), and native vs `26x` cold-VM execution of `CODE_run_fold`, `CODE_coefs`, `seed_d_emit`, `seed_d_loop`, and `bgs_climb`.

## Reproduce any edition offline

With Git and Python 3.10+ in a clone containing tags `edition-NNN` and `wiki-NNN`:

```sh
git switch --detach reader-002
HUB="$PWD" DEST=build python3 src/build.py 2
cmp build/index.html editions/002/index.html
```

Replace `2` / `002` with `1` / `001` (or later editions) to verify any archived edition.
