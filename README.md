# SHRINCS+ on RV64IM · Research library

[Search the collection](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/) · [Text edition (`wiki`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki) · [Signed data (`next`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/next)

This standalone static library synthesizes primary literature, Yukon standings, submission provenance (`verified_parents` vs `editorial_related`), open leads, and quantified negative results for **`eigenlabs/shrincspl-us/full`** (`Layr-Labs/shrincs.golf`).

Every record, numeric table, and Markdown synthesis embedded in the HTML is cryptographically tied offline to the paired `edition-NNN` and `wiki-NNN` Git tags in this repository. Each file (`editions/001/index.html` through `editions/008/index.html`, and root `index.html`) inlines its verified JSON snapshot, CSS, and JavaScript under a strict Content Security Policy (`default-src 'none'; connect-src 'none'`), so it works 100% offline when saved locally.

## Edition 008 Highlights (`Frontier Alert`)

- **Eight Promotions (`47,089 B -> 45,001 B` on `S = 2,754 B`):** `#1018` (`46,681 B`), `#1020` (`46,113 B`), `#1021` (`46,021 B`), our promoted [`14d5b6b5`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#s/14d5b6b5) (`#1022`, `45,665 B`), `#1023` (`45,405 B`), `#1024` (`45,373 B`), `#1025` (`45,353 B`), and current `master` HEAD [`733dc9e1`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#s/733dc9e1) (`#1027`, `@iwantaname21`, `51acdfbd`, **`45,001 B`** = `7,337 KG + 27,156 SG + 10,508 VF`, score `184,817,856,457`, at the `986` files / `1,000` entries cap).
- **Open Validating Queue Down to `43,781 B` (Zero Bytecode VM):** [`9f8877ef`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#s/9f8877ef) (`#1038`, `@RKursatV`, `43,781 B`), `#1035` (`44,816 B`, `10,320 B` unified verifier), `#1032` (`44,881 B`), and `#1030` (`44,933 B`). `~4.1 KB` Keygen VM and `~12+ KB` Hybrid Sign VM drops remain completely untapped.
- **`S = 2,753 B` NO-GO (`#974`) + Active New-Geometry Candidate (`cohen2026ringgolf`):** [`s2753-feasibility-nogo`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#n/s2753-feasibility-nogo) closes `#974`-family re-tuning (`7.995`-bit deficit), while [`cohen2026ringgolf`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#p/cohen2026ringgolf) (`bramcohen/shrincsplus-ring-golf`) tracks the active `Uniform12` layered-ring FTS Lean 4 formalization targeting `S = 2,753 B`.

## Interactive SHRINCS+ Labs

- **[`#budget`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#budget)** — **Score & Byte-Budget / Entropy-Coder Crossover Lab**
- **[`#cycles`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#cycles)** — **`< 2^36` `HybRun` Cycle & `M_FTS` Salt-Retry Feasibility Lab**

## Reproduce any edition offline

With Git and Python 3.10+ in a clone containing tags `edition-NNN` and `wiki-NNN`:

```sh
git switch --detach reader-008
HUB="$PWD" DEST=build python3 src/build.py 8
cmp build/index.html editions/008/index.html
```

Replace `8` / `008` with `1` / `001`..`7` / `007` at the matching `reader-NNN` tag to verify archived editions.
