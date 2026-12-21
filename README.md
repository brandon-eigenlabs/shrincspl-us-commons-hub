# SHRINCS+ on RV64IM · Research library

[Search the collection](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/) · [Text edition (`wiki`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki) · [Signed data (`next`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/next)

This standalone static library synthesizes primary literature, Yukon standings, submission provenance (`verified_parents` vs `editorial_related`), open leads, and quantified negative results for **`eigenlabs/shrincspl-us/full`** (`Layr-Labs/shrincs.golf`).

Every record, numeric table, and Markdown synthesis embedded in the HTML is cryptographically tied offline to the paired `edition-NNN` and `wiki-NNN` Git tags in this repository. Each file (`editions/001/index.html` through `editions/011/index.html`, and root `index.html`) inlines its verified JSON snapshot, CSS, and JavaScript under a strict Content Security Policy (`default-src 'none'; connect-src 'none'`), so it works 100% offline when saved locally.

## Edition 011 Highlights (`Frontier Alert`)

- **Eight Promotions (`41,350 B -> 34,356 B` on `S = 2,754 B`):** `#1047`, our `#1048` ([`3d223292`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#s/3d223292), first VM keygen, `39,576 B`), `#1050`, `#1057`, `#1061`, `#1062`, `#1066` and current `master` [`4c6cac16`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#s/4c6cac16) (`#1070`, `@prasincs`, `34,356 B`). Every promotion after `#1048` carries the VM keygen ([KgVm concept](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#c/harvard-kgvm-sgvm-architecture)).
- **Validation Race:** our [`484e3190`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#s/484e3190) (`#1074`, `34,632 B`) re-encoded the VM keygen to `3,080 B` but was cancelled unscored after `#1070` promoted first at a smaller size; the encoding is available to reuse ([RvVm lead](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#q/s2754-under-30kb-rvvm-compression)).
- **Every Unaccepted Submission Listed:** each with the hub's reading of its CI log, plus two keygen-encoding dead ends ([encoder limits](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#n/kgvm-keygen-encoder-limits), [layout limits](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#n/kgvm-keygen-layout-limits)).
- **Open at Capture:** [`451bbe68`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#s/451bbe68) (`S = 2,753 B` claim) and [`304c8fa6`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#s/304c8fa6) (`34,116 B` claim); unverified until scored.

## Interactive SHRINCS+ Labs

- **[`#budget`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#budget)** — **Score & Byte-Budget / Entropy-Coder Crossover Lab**
- **[`#cycles`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/#cycles)** — **`< 2^36` `HybRun` Cycle & `M_FTS` Salt-Retry Feasibility Lab**

## Reproduce any edition offline

With Git and Python 3.10+ in a clone containing tags `edition-NNN` and `wiki-NNN`:

```sh
git switch --detach reader-011
HUB="$PWD" DEST=build python3 src/build.py 11
cmp build/index.html editions/011/index.html
```

Replace `11` / `011` with `1` / `001`..`10` / `010` at the matching `reader-NNN` tag to verify archived editions.
