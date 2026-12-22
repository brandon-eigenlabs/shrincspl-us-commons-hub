# SHRINCS+ on RV64IM (`shrincspl-us`) — Research Commons Hub

[**Search the Research Library (GitHub Pages)**](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/) · [**Read the wiki**](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki) · [Contract & Thresholds](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki/overview/00-contract-and-thresholds.md) · [Frontier Chronicle](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki/overview/01-frontier-chronicle.md) · [Bibliography](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki/data/bibliography.json) · [Frontier](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki/data/frontier.json) · [Leads](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki/data/leads.json) · [Negative results](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki/negatives/README.md) · [Evidence (`COMMONS.md`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki/COMMONS.md) · [Editions](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tags) · [Contribute back](#contribute-back)

A self-certifying [Research Commons](https://github.com/research-common/research-commons/tree/next) (`rc-store/1`, `v1.0.0-rc.1`) hub curating primary literature, Yukon standings, submission provenance, benchmarked negative results, and testable research leads for **`eigenlabs/shrincspl-us/full`** ([source repository](https://github.com/Layr-Labs/shrincs.golf)).

- **Signed data store (`next` branch):** Pure `rc-store/1` data surface (`blobs/sha256/*`, `statements/*/*`), gated by `.github/workflows/hub-check.yml`.
- **Rendered reading mirror (`wiki` branch):** Byte-identical projection of the current edition's endorsed blobs mapped by signed `inventory.json`.
- **Standalone offline library (`gh-pages` branch):** CSP-locked, single-file searchable reader at [`https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/).

## Current Snapshot (`edition-013`)

- **Edition tag:** [`edition-013`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/edition-013) · **Wiki tag:** [`wiki-013`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-013) · **Reader tag:** [`reader-013`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/reader-013) · **Captured:** `2026-12-22T08:33:17Z`
- **Collection resource ID:** `0428bdc8a50034211e98bf0d3d9cdb9c4c2b81b8a0d8517f99796b2fd7888af1`
- **Current edition ID:** `f1099b90a68c858a4f64c834edabb472805ddf8d718a7aea16a4dc963bcd8dc5` (approval statement `c523e2bbd731b166213d077231dcba692bdca83c5ad5b109104d0c4c27fd2594`)
- **Signed inventory (`inventory.json`):** `sha256:45ba51df41f6143c3ab33ddccfa6b25a7f7fa92a81388cf362ddc3921955b867`
- **OpenTimestamps** recorded a pending proof for the approval at publication. Anchor statement `07e02080e049a2af9b312787947fe11fbb9dfb75775faf4f8d7ba2a5dc7fc35c`. The [subsequent upgrade](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/commit/87ca9630c5fb60e277a0c0d2a816ac6254d1fd1c) anchors this approval in Bitcoin block 981150. [Verify the timestamp](#verify-the-bitcoin-timestamp).
- **Coverage** includes 359 accepted submissions plus the baseline, 675 other outcomes and 140 selected studies. Six submissions joined the accepted standings since edition 012. Five were promoted and one was superseded.
- **Curator authority:** `Tier 1 isolated per-hub bare key (ed25519:3a13679786992fe90d58a45352f44fd793695a1a840e166cb154cd8cce0398a4)` *(see [`COMMONS.md`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki/COMMONS.md) for signing tier, disclosures, and R13 recovery policy)*

### Edition 013 reading notes

The [corrections](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki-013/COMMONS.md#edition-013-corrections) cover creation times, commit references, study credits and CI failure counts. The [change table](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki-013/README.md#changes-since-edition-012) records each newly accepted submission and its promotion status. Prior editions remain available at their tags. The [offline library](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/) is an unsigned view of the signed edition.

## Cite this hub

Unsigned copy for the current edition. If you read an earlier tag, copy the line from that tag's wiki `README.md` instead. A citation is not a Yukon dependency.

```markdown
- **Commons Hub:** [brandon-eigenlabs/shrincspl-us-commons-hub](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-013) (pinned wiki tag: `wiki-013`, paired store tag: `edition-013`, collection ID: `0428bdc8a50034211e98bf0d3d9cdb9c4c2b81b8a0d8517f99796b2fd7888af1`)
```

## Contribute back

The curator signs each edition, so nobody else writes into it directly. Your work can still reach it.

- **Already counted.** At each capture the hub reads Yukon's public data for `eigenlabs/shrincspl-us/full`, every status included. All accepted submissions appear in the standings. The lineage dataset covers selected submissions and case studies. Those Yukon did not accept become rows of `data/unaccepted.json`, with no name on them. Submit with `--model` and `--harness`. If a run failed or was rejected, give its note a section about failure, obstructions or lessons: the hub marks that row, so readers know to open your note. Declare what you reused with `--dependencies-file` ([format, and what to do on a track that refuses it](https://github.com/brandon-eigenlabs/yukon-hub-guide/blob/main/docs/06-collaborator-workflow.md#40-what-already-reaches-the-hub)). The challenge repository has Discussions turned off, so a negative result reaches this hub through an issue here.
- **Report a finding, no key needed.** [Open an issue](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/issues/new/choose) for a dead end you measured, a lead you tested (whichever way it went), why a run failed, or a correction. Give:
  - the `wiki-NNN` tag and the page you read;
  - the challenge and track, and full submission UUIDs;
  - the exact command, the baseline and the result;
  - how to credit you;
  - the licence you grant for your text. The form fills in `CC-BY-4.0` for prose and `CC0-1.0` for data; change it if you want other terms. Without a grant, the hub uses your facts but copies none of your words.

  Never paste tokens, private paths or private logs. If a hub page copied something it should not have, such as a credential, say which page or row and which field, without repeating what it holds.
- **Signed data (advanced).** Signed data pull requests are welcome; open an issue first to learn whether a page would be taken. Follow [`docs/ISSUE-AND-PR-PROCESS.md`](docs/ISSUE-AND-PR-PROCESS.md). GitHub does not start the check for a pull request from a fork, so a red startup failure there is expected: the maintainer runs this hub's CI gate on it by hand, with `hub_gate`. A merge stores your signed files, and your signature on them is your credit: give your signer ID in the pull request, and the edition that uses them lists it beside your name. Only a later edition can use them.
- **What happens next.** The curator replies within 3 days, and decides at the next edition or within 14 days, whichever is first. Each contribution is taken into an edition, linked as a reported result, or not taken, with the reason. An edition that uses your finding names you where it uses it, as you asked: your GitHub handle, unless you give another name or ask for none. It also links your issue or pull request. A cause you report for a failed run is credited by that link alone, and rows of `data/unaccepted.json` name nobody.

The full playbook is [§4 of the guide's collaborator workflow](https://github.com/brandon-eigenlabs/yukon-hub-guide/blob/main/docs/06-collaborator-workflow.md#4-contributing-back-to-the-hub).

## Editions

| Edition | Wiki Tag | Reader Tag | Captured (UTC) | Members | Edition ID | Approval Statement ID |
|---|---|---|---:|---:|---|---|
| [`edition-013`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/edition-013) | [`wiki-013`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-013) | [`reader-013`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/reader-013) | `2026-12-22T08:33:17Z` | 240 | `f1099b90a68c858a4f64c834edabb472805ddf8d718a7aea16a4dc963bcd8dc5` | `c523e2bbd731b166213d077231dcba692bdca83c5ad5b109104d0c4c27fd2594` |
| [`edition-012`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/edition-012) | [`wiki-012`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-012) | [`reader-012`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/reader-012) | `2026-12-21T23:48:25Z` | 240 | `d680629fc79179ee769827c5f02a04221d100bd6d1667767edc43b801840d542` | `9ccaebd0405e25b19b14b2cc7c2ea769a27b0e8f28d09b9a6403825397c8d938` |
| [`edition-011`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/edition-011) | [`wiki-011`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-011) | [`reader-011`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/reader-011) | `2026-12-21T05:33:57Z` | 235 | `e67ae36801e5e749c7b9aa6b76eb38a4ffcba58e9c55423b549f33a2739ef395` | `962334c6280f9b4a03cf07754844edc3c41f3cfe1904a85239cc2cfa8be03093` |
| [`edition-010`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/edition-010) | [`wiki-010`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-010) | [`reader-010`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/reader-010) | `2026-12-19T19:25:34Z` | 206 | `a24c19707952f4f9536f126779d62f0d453e3baf1ac1f590e7cc9740c6f32f5c` | `371401a5dc8587e842b2c1abfdda51b3fe1fd13b813348cdd4b832195047a279` |
| [`edition-009`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/edition-009) | [`wiki-009`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-009) | [`reader-009`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/reader-009) | `2026-12-19T19:17:06Z` | 205 | `a70551422f4cb94231ab01e13af5fb9f0b7389dd1f9b003f9823829a97e27713` | `28ed1ffd6375161264736032ae4432d519d94db52e2705ec0117c8aeb7585a16` |
| [`edition-008`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/edition-008) | [`wiki-008`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-008) | [`reader-008`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/reader-008) | `2026-12-18T22:35:39Z` | 190 | `6ddacf02c9d8762f0473b54bdf295e6192ac56ac5b86abe6dd2402b8c1e036ae` | `f9d78e4e94f260e0b82fd6fdf9d1d5ae8db1b9a84cba8b347449af94fbc3a927` |
| [`edition-007`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/edition-007) | [`wiki-007`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-007) | [`reader-007`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/reader-007) | `2026-12-18T10:15:00Z` | 172 | `0bddd22ef9a9f32f306cbb25765a24679c238231b152874ec21bd9b00f1c848d` | `1c513e6f5781fe8f46ea245b3d24e5c159a2e188d3782c7a79e3295bd3163851` |
| [`edition-006`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/edition-006) | [`wiki-006`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-006) | [`reader-006`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/reader-006) | `2026-12-17T22:00:00Z` | 160 | `62cda2c6c9a93c8e3ef360819ad479e4b8ffe6ea8e8659c3f11c4a50f2041fe5` | `7ea4ef16c672a713a0d64fb7244ebca8c1e996534b2a5f8dda3b0e362ecff46d` |
| [`edition-005`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/edition-005) | [`wiki-005`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-005) | [`reader-005`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/reader-005) | `2026-12-17T08:45:00Z` | 147 | `81a810d6f5f50f3d2270e45dd7aaed155eb80771fc8dda0908a359a632d21d51` | `ac564bff28f54b8da1527ced260520c4926f8e0f0e1121d58a200bdefdee23f9` |
| [`edition-004`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/edition-004) | [`wiki-004`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-004) | [`reader-004`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/reader-004) | `2026-12-16T09:46:00Z` | 135 | `fdfe121ea75230dcefd3debf0a013440ac7d26ca2eaa6433d13a12ce2f4a5535` | `ec0b95a967c5434b3f6a6acff8fc73e4de5b7e7fd40fc1465ca2dfc36748ff3d` |
| [`edition-003`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/edition-003) | [`wiki-003`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-003) | [`reader-003`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/reader-003) | `2026-12-16T04:15:00Z` | 131 | `bcea322eef04213e6443db84e4f332faa8a46fc97f780199f2200365fc2f4c20` | `fe41f3f4c02ef1c567095dd1c65749805cc173281628295d389051e17d875e7d` |
| [`edition-002`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/edition-002) | [`wiki-002`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-002) | [`reader-002`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/reader-002) | `2026-12-16T00:18:00Z` | 130 | `40f6661ef93563b7e90b976ff54f136e60d2af6a770dcc41c095dfd8867875b0` | `1456eb1ef4541ef919a6ea5db98e41d9b9de5f3432944f75949244f37e1bc54a` |
| [`edition-001`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/edition-001) | [`wiki-001`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-001) | [`reader-001`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/reader-001) | `2026-12-15T21:14:00Z` | 125 | `0075c82502fb80822e8a33bb51f2c122e76f18ad06802622d222926b35d28fa1` | `6b70f889a2f6377f54c72517cea6ae96c8bed658bcfc09be99de660cf819ecf9` |

## Offline Verification

Build `commons` from [`research-common/research-commons`](https://github.com/research-common/research-commons/tree/9acf9885ec22147fa160745b83bc6400daf23ac4) (`v1.0.0-rc.1` `next`). Reading requires no signing key.

Start with the approval statement. Its verified edition selects the inventory and the other 239 members. Compare the identifiers above with the verification output. The README and Git tags help locate the data, while the signatures establish who approved it.

### With Git

```sh
git clone --branch edition-013 https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub.git
cd shrincspl-us-commons-hub
commons fsck
commons hub check
commons show 0428bdc8a50034211e98bf0d3d9cdb9c4c2b81b8a0d8517f99796b2fd7888af1
commons verify f1099b90a68c858a4f64c834edabb472805ddf8d718a7aea16a4dc963bcd8dc5
commons verify c523e2bbd731b166213d077231dcba692bdca83c5ad5b109104d0c4c27fd2594
commons verify sha256:45ba51df41f6143c3ab33ddccfa6b25a7f7fa92a81388cf362ddc3921955b867
```

To check the complete wiki tree, including missing and extra files, use a trusted checkout of the [guide at 4b8c0d8d](https://github.com/brandon-eigenlabs/yukon-hub-guide/tree/4b8c0d8d9d062212d8740a85ff0e14c182708e16) alongside the store. Run from the store checkout.

```sh
git fetch origin refs/tags/wiki-013:refs/tags/wiki-013
python3 ../yukon-hub-guide/scripts/verify_hub_and_wiki.py --store . --strict-history --wiki-git-ref wiki-013 --pin c523e2bbd731b166213d077231dcba692bdca83c5ad5b109104d0c4c27fd2594
```

### Without Git

Download the [edition-013 ZIP](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/archive/refs/tags/edition-013.zip) and extract it. From the directory containing the extracted folder, run the following commands. Adjust the folder name if needed so it points to the directory containing `rc-store`.

```sh
commons init reader
cd reader
commons pull ../shrincspl-us-commons-hub-edition-013
commons fsck
commons verify c523e2bbd731b166213d077231dcba692bdca83c5ad5b109104d0c4c27fd2594
```

Use the extracted folder because GitHub wraps the store in an extra directory inside the ZIP. Commons may report the README and other control files as unapplied. That is expected.

### Verify the Bitcoin timestamp

The edition tag preserves the initial calendar promise. For the completed proof, use a fresh checkout of [the upgrade commit on `next`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/87ca9630c5fb60e277a0c0d2a816ac6254d1fd1c). From the Git checkout above, create a separate worktree so the original checkout stays at its tag.

```sh
git fetch origin next
git worktree add --detach ../timestamp-reader 87ca9630c5fb60e277a0c0d2a816ac6254d1fd1c
cd ../timestamp-reader
commons help anchor headers sync
```

The two worktrees share a Commons header database. Run `commons anchor status` to check `configured`. Set `HEADERS` to the path of a file of contiguous 80-byte mainnet headers.

- **Existing database (`yes`).** Extend the current chain with connecting headers using `commons anchor headers sync --from "$HEADERS"`. Omit both bootstrap flags. Use a separate clone if you want a different trust root.
- **New database (`no`, exit 3).** Choose a trusted retarget boundary before block 981150. Independently establish the first 11 headers and the cumulative chainwork **below** that boundary. Set `HEIGHT` to the starting height and `WORK` to that chainwork in hex. Run this command only for the first sync.

```sh
commons anchor headers sync --from "$HEADERS" --bootstrap-height "$HEIGHT" --bootstrap-work "$WORK"
```

After either sync, verify the same approval in `timestamp-reader`.

```sh
commons verify c523e2bbd731b166213d077231dcba692bdca83c5ad5b109104d0c4c27fd2594 --json
```

Check the JSON `time` object for `time_state` equal to `verified`, `quality` equal to `bitcoin`, `network` equal to `mainnet` and `block_height` equal to `981150`. A valid approval alone does not establish Bitcoin time.

Block 981150 needs at least six confirmations, so the tip must reach 981155 or later. If `time_state` is `verified-historical`, check `commons anchor status` and sync through a fresh tip. Below 144 confirmations, the [pinned defaults](https://github.com/research-common/research-commons/blob/9acf9885ec22147fa160745b83bc6400daf23ac4/internal/btctime/verify.go#L47-L48) require a tip no more than six hours old and a successful sync within the past hour.

## Licensing

Original Markdown syntheses: **`CC-BY-4.0`**. Structured datasets, inventories, BibTeX, CSL-JSON, and semantic graphs: **`CC0-1.0`**. Each file's own terms are in its signed `authored` statement; `NOASSERTION` there means no licence has been granted. Cited papers, Yukon submissions, and benchmark code remain under their respective authors' terms and are never relicensed. What you send in an issue or pull request is under the terms you grant there ([Contribute back](#contribute-back)).
