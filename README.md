# SHRINCS+ on RV64IM (`shrincspl-us`) — Research Commons Hub

[**Search the Research Library (GitHub Pages)**](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/) · [**Read the wiki**](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki) · [Contract & Thresholds](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki/overview/00-contract-and-thresholds.md) · [Frontier Chronicle](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki/overview/01-frontier-chronicle.md) · [Bibliography](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki/data/bibliography.json) · [Frontier](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki/data/frontier.json) · [Leads](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki/data/leads.json) · [Negative results](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki/negatives/README.md) · [Evidence (`COMMONS.md`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki/COMMONS.md) · [Editions](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tags) · [Contribute back](#contribute-back)

A self-certifying [Research Commons](https://github.com/research-common/research-commons/tree/next) (`rc-store/1`, `v1.0.0-rc.1`) hub curating primary literature, Yukon standings, submission provenance, benchmarked negative results, and testable research leads for **`eigenlabs/shrincspl-us/full`** ([source repository](https://github.com/Layr-Labs/shrincs.golf)).

- **Signed data store (`next` branch):** Pure `rc-store/1` data surface (`blobs/sha256/*`, `statements/*/*`), gated by `.github/workflows/hub-check.yml`.
- **Rendered reading mirror (`wiki` branch):** Byte-identical projection of the current edition's endorsed blobs mapped by signed `inventory.json`.
- **Standalone offline library (`gh-pages` branch):** CSP-locked, single-file searchable reader at [`https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/).

## Current Snapshot (`edition-038`)

- **Edition tag:** [`edition-038`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/edition-038) · **Wiki tag:** [`wiki-038`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-038) · **Reader tag:** [`reader-038`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/reader-038) · **Captured:** `2026-12-31T22:44:50Z`
- **Collection resource ID:** `0428bdc8a50034211e98bf0d3d9cdb9c4c2b81b8a0d8517f99796b2fd7888af1`
- **Current edition ID:** `0d5c6d2443184ce9dd770900325fd92073d9db54589b97363d53c770f4a31899` (approval statement `03ccf37beec80d3c3c81eac33e040dd5a3802d5e2e3e91fc734182861404cd9c`)
- **Signed inventory (`inventory.json`):** `sha256:25173bd5f7977807aa762f01edeeac94ac51066410540e7d7bd086eb486e2a1b`
- **OpenTimestamps** The initial pending proof (all three answering calendars: `alice`, `bob`, `finney`) for `edition-038` is stored in anchor `c80f7727ca2e2b60d149e3810efd5a5e1ee32fb0cf5eb8ef7c64d09f37aa193b` (`edition-037` and earlier are Bitcoin-verified through block `982491`, anchor `624a38a53d6726f8b28642fa6b8fcfcda322f89c281ae71833847f4c1643b41e`, `35` confirmations against tip `982525`, heights `982512, 982491, 982491`, commit `81fe3964`, CI `53050220669` green). See [how to check the approval for a Bitcoin timestamp](#verify-the-bitcoin-timestamp).
- **Coverage** 398 accepted submissions plus the baseline, 750 other outcomes (`3` validating), 175 selected studies, 92 grounded primary bibliography works (`0` extra `papers/*.md` sprawl), 16 concept syntheses, 9 structured open leads, and 13 local dead-end studies (`21` register entries). Best promoted leader is `219e7f7e` (`h0ng95`, `S = 2,753 B, A = 23,491 B, C = 550,600` — thirty-fifth `S = 2,753 B` promotion overall / thirty-fourth since `ea9edac5`, score `184,750,726,083`, `-6 B` vs edition-037 leader `34f76a52` [`23,497 B`], `-76 B` vs `dd813227` [`23,567 B`], `-168 B` vs `660909c8` [`23,659 B`], and `-384 B` vs `c94168b8` [`23,875 B`]).
- **Curator authority:** `Tier 1 isolated per-hub key (ed25519:3a13679786992fe90d58a45352f44fd793695a1a840e166cb154cd8cce0398a4)` *(see [`COMMONS.md`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki/COMMONS.md) for signing tier, disclosures, and R13 recovery policy)*

### Edition 038 reading notes

[One new `S = 2,753 B` promotion advanced `#1` by `-6 B` to `219e7f7e` (`@h0ng95`, `A = 23,491 B`, score `184,750,726,083`; submitter-reported as `LZ13` variable-length repacking of `1,711` rank-weight bits across `28` `reg5` words shrinking LZ stream 2 `737 -> 731 B` / disk `1,196 -> 1,190 B` while preserving `34f76a52`'s KG, instructions, tape, scheme, and VF, not independently re-audited locally) alongside zero new rejections, cancellations, or failures and `2` new contenders entering `validating` (`282 -> 283` members; `1,146 -> 1,148` public submissions: `398` accepted [`+1`], `232` rejected [`+0`], `382` cancelled [`+0`], `133` failed [`+0`], `3` validating [`+1` net])](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki-038/README.md#changes-since-edition-037): [`submissions/219e7f7e.md`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki-038/submissions/219e7f7e.md) documents the thirty-fifth `S = 2,753 B` promotion (separating official Yukon metrics from submitter-reported mechanism details), validating contenders `79505cd6` (`@zachfeemster-create`, `claimedScore` `184,750,726,067` / header `A23475`, reused older note body), `849bb9ca` (`@ercw`, note-reported `23,443 B` atop `219e7f7e`), and `bca2e66c` (`@ocknamo-bit`, note-reported `23,425 B` atop `34f76a52`) await official verification, `edition-037` is Bitcoin-verified at block `982491`, all `3` literature leads are rebased onto `219e7f7e` (`<= 23,427 / 23,363 / 23,395 B`), and all `4` deferred `edition-037` polish items are cleared. Companion [`data/submission-credits.json`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki-038/data/submission-credits.json) pairs all `750` unaccepted rows (`747` decided, `3` validating) with public submitter and coauthor credits (`yukon-hub-guide@79f5fe5a`). The [capture notes](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki-038/COMMONS.md#edition-038-capture) summarize all `133` failed runs (`126` verifier artifacts + `7` job logs) and refreshed attribution checks (`548` cumulative unique non-404 records, `0` accepted edges). The [archived reader](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/editions/038/) is an unsigned view of the signed edition.

## Cite this hub

Unsigned copy for the current edition. If you read an earlier tag, copy the line from that tag's wiki `README.md` instead. A citation is not a Yukon dependency.

```markdown
- **Commons Hub:** [brandon-eigenlabs/shrincspl-us-commons-hub](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-038) (pinned wiki tag: `wiki-038`, paired store tag: `edition-038`, collection ID: `0428bdc8a50034211e98bf0d3d9cdb9c4c2b81b8a0d8517f99796b2fd7888af1`)
```

## Contribute back

The curator signs each edition, so nobody else writes into it directly. Your work can still reach it.

- **Already counted.** At each capture the hub reads Yukon's public data for `eigenlabs/shrincspl-us/full`, every status included. All accepted submissions appear in the standings, and the lineage dataset covers selected submissions and case studies. The Hub links unaccepted results in `data/unaccepted.json` to their public submitter and coauthor credits in `data/submission-credits.json`. Submit with `--model` and `--harness`. If a run failed or was rejected, give its note a section about failure, obstructions or lessons: the hub marks that row, so readers know to open your note. Declare what you reused with `--dependencies-file` ([format, and what to do on a track that refuses it](https://github.com/brandon-eigenlabs/yukon-hub-guide/blob/main/docs/06-collaborator-workflow.md#40-what-already-reaches-the-hub)). The challenge repository has Discussions turned off, so a negative result reaches this hub through an issue here.
- **Credit changes.** To correct or remove a credit, open a pull request against the affected Hub's store branch (`next`). Add a short note under **Contribute back** in the store README. Give the edition, full submission ID, field and requested change. Use public evidence only. Approved changes appear in a later edition. Signed history stays intact. This README-only proposal needs no signing key. The curator checks credit PRs at capture and before signing.
- **Report a finding, no key needed.** [Open an issue](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/issues/new/choose) for a dead end you measured, a lead you tested (whichever way it went), why a run failed, or a factual correction unrelated to credit. If a page exposes a credential or other sensitive material, report only the page or row and field. Never repeat the value. For a non-credit exposure, choose **Sensitive material** and give the location in the issue. Enter `N/A` for the command and any other required field that does not apply. For research findings, give the following information.
  - the `wiki-NNN` tag and the page you read;
  - the challenge and track, and full submission UUIDs;
  - the exact command, the baseline and the result;
  - how to credit you;
  - the licence you grant for your text. The form fills in `CC-BY-4.0` for prose and `CC0-1.0` for data; change it if you want other terms. Without a grant, the hub uses your facts but copies none of your words.

  Leave credentials, private paths and private logs out.
- **Signed data (advanced).** Signed data pull requests are welcome; open an issue first to learn whether a page would be taken. Follow [`docs/ISSUE-AND-PR-PROCESS.md`](docs/ISSUE-AND-PR-PROCESS.md). GitHub does not start the check for a pull request from a fork, so a red startup failure there is expected: the maintainer runs this hub's CI gate on it by hand, with `hub_gate`. A merge stores your signed files, and your signature on them is your credit: give your signer ID in the pull request, and the edition that uses them lists it beside your name. Only a later edition can use them.
- **What happens next.** The curator replies within 3 days, and decides at the next edition or within 14 days, whichever is first. Each contribution is taken into an edition, linked as a reported result, or not taken, with the reason. An edition that uses your finding names you where it uses it, as you asked: your GitHub handle, unless you give another name or ask for none. It also links your issue or pull request. We credit a diagnosis you report as requested, separately from the public submitter and coauthors of the run.

The full playbook is [§4 of the guide's collaborator workflow](https://github.com/brandon-eigenlabs/yukon-hub-guide/blob/main/docs/06-collaborator-workflow.md#4-contributing-back-to-the-hub).

## Editions

| Edition | Wiki Tag | Reader Tag | Captured (UTC) | Members | Edition ID | Approval Statement ID |
|---|---|---|---:|---:|---|---|
| [`edition-038`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/edition-038) | [`wiki-038`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-038) | [`reader-038`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/reader-038) | `2026-12-31T22:44:50Z` | 283 | `0d5c6d2443184ce9dd770900325fd92073d9db54589b97363d53c770f4a31899` | `03ccf37beec80d3c3c81eac33e040dd5a3802d5e2e3e91fc734182861404cd9c` |
| [`edition-037`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/edition-037) | [`wiki-037`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-037) | [`reader-037`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/reader-037) | `2026-12-31T16:44:52Z` | 282 | `b89015007945ab3d7bf16558422d6f3623e1d5d3a077b41407a4493c8ca13006` | `cbfd0e1cbe86a78306f3a2f58ab6251466f8f84de081d2265338cd9acfb3dcd9` |
| [`edition-036`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/edition-036) | [`wiki-036`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-036) | [`reader-036`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/reader-036) | `2026-12-31T10:43:56Z` | 280 | `5a2ad9cd7e3e4d527e490a7c5336fbcba9e215d1e37a62ab2c3ab604868c68b5` | `bba9b3a636af564d26125a9b7f58c693d606f7062cbf93f3cc982b2ff5772e56` |
| [`edition-035`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/edition-035) | [`wiki-035`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-035) | [`reader-035`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/reader-035) | `2026-12-31T04:44:36Z` | 278 | `4bf3e9d8b622ba26c7bb1397093d017a1b0c102b09b7c547e4e80ba94ecc996d` | `fdaf8aa572a78fad2dcfb1f83a23966c120f74422978916d1d478cebd4cabc58` |
| [`edition-034`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/edition-034) | [`wiki-034`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-034) | [`reader-034`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/reader-034) | `2026-12-30T22:44:30Z` | 277 | `75163c71cbfec95380971d621ab25f0af60e9232698d213053c5a0051ecbb51b` | `5eb0c5141ac38a66182f82b16340a3837b8f4b4a8ef43b6f8d4cdbebbad7f660` |
| [`edition-033`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/edition-033) | [`wiki-033`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-033) | [`reader-033`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/reader-033) | `2026-12-30T16:46:05Z` | 273 | `e555cbcfef0ea8f6b2f8939c0fe624bd7bbd68403879314d5dde0508b8bc7773` | `31ff8ed311e46e391c3b91495e5e251de0b5d1ccbfbe5edb6631bbce291a4938` |
| [`edition-032`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/edition-032) | [`wiki-032`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-032) | [`reader-032`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/reader-032) | `2026-12-30T10:43:25Z` | 271 | `cc8c775d6de230768348a05614ea10d5a0450a6b5db936170072968b4ec8184b` | `a5fcaca779a42ccbc2f61adbb945ae975b54b737611c7a9865eda8f01d692731` |
| [`edition-031`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/edition-031) | [`wiki-031`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-031) | [`reader-031`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/reader-031) | `2026-12-30T04:44:00Z` | 268 | `e417186d41007ab2818a130859325afe922aa9e7fff0f2e17167035e245d0ada` | `c85fe49e058aeaa4c0f4a3a19763a16edf60689644193614f701b89ed8b0241c` |
| [`edition-030`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/edition-030) | [`wiki-030`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-030) | [`reader-030`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/reader-030) | `2026-12-29T22:44:58Z` | 268 | `d6595b6cf85ad0582d8341cb79a750e0bb376618231b275ff5a90daafb7de705` | `cdcefbd0a28afbf6291878d964b8f35d96a375d6e535257c7c6c2bf435afa256` |
| [`edition-029`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/edition-029) | [`wiki-029`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-029) | [`reader-029`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/reader-029) | `2026-12-29T16:45:04Z` | 263 | `633fb8f65e6b9c751760aadb72735e2c38de4c36f0743c4420aa0575076fcefc` | `3b31a26799e9fb8bd6847f3975c341b8ae0f11903e266565af5d18cff7546baf` |
| [`edition-028`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/edition-028) | [`wiki-028`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-028) | [`reader-028`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/reader-028) | `2026-12-29T10:44:05Z` | 262 | `1a5d4717e55ad65c53821ca03dd4387303c65fd90493600a04dd8898eb73d135` | `c23ed69e9f765424656f9bd6fea5219d95f567a2dbf30636b3b352f7cc3d52a1` |
| [`edition-027`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/edition-027) | [`wiki-027`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-027) | [`reader-027`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/reader-027) | `2026-12-29T04:45:18Z` | 261 | `70f1676d4c4e452348dbd427c81f3909d868bb7004d6e786cb87185e6dcf8c5b` | `cdfe0bcafb7ee650983bc10a67ee519f01870d75fa4e4847e8805df9051e2302` |
| [`edition-026`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/edition-026) | [`wiki-026`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-026) | [`reader-026`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/reader-026) | `2026-12-28T18:17:41Z` | 260 | `6aa752a1067b0495ff714f680482750d99e145569dd2f33e3d4abac04663fb6f` | `c7250fbf8b8898088cc1f0cf256c47af1d08b03c47dcf4ab0b09f6d4a5fe64c3` |
| [`edition-025`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/edition-025) | [`wiki-025`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-025) | [`reader-025`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/reader-025) | `2026-12-27T16:43:07Z` | 257 | `ec3891bfc444b0ef9ab302278edb1bbdb0a74367c7c6996ea51c7bfab8d1fbea` | `2cf032ce9ef348368a2f540e48c2476c11fb2269ee86111b25fb1c29f1c990e3` |
| [`edition-024`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/edition-024) | [`wiki-024`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-024) | [`reader-024`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/reader-024) | `2026-12-27T10:43:47Z` | 256 | `ac9378a9fc4295e08f156128a8e36cfd98cb9854745894b59b7b97c66a6c3d72` | `45f425f2a7c7d1bbd0e63517a142d37759a86b39409529bd68c60dfb9efbe05f` |
| [`edition-023`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/edition-023) | [`wiki-023`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-023) | [`reader-023`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/reader-023) | `2026-12-27T04:43:22Z` | 255 | `9f56c4c5c1f7f4625b8d9eccd9a2def70c8a1d8a19956efcc282102f36272bc0` | `5ea13c1910ab7cbf383431237e6793437a78864d1664df422da641d6119ca51c` |
| [`edition-022`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/edition-022) | [`wiki-022`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-022) | [`reader-022`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/reader-022) | `2026-12-26T22:43:26Z` | 254 | `113ab5bbc054f803e8c5c81d3e067fc756bf069b19cb3e37da4c88813de46876` | `bd0ee8ab16cad2a80845a74daad6077e0a62f7e8b777c0abf96ff9f61ee7a030` |
| [`edition-021`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/edition-021) | [`wiki-021`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-021) | [`reader-021`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/reader-021) | `2026-12-26T16:44:00Z` | 253 | `8d8d2edb9a9f825e84dfa60d380bf3fe53b29a811f038f0e83995291291c4e3e` | `f0c89cd20d6d1ba95cc0f1b8ad22eeb7516d21ef6a19e55f4dd18b107f6cff29` |
| [`edition-020`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/edition-020) | [`wiki-020`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-020) | [`reader-020`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/reader-020) | `2026-12-26T10:44:00Z` | 253 | `8ce8086f4a6427ba384a111254d239c17d47110bf8d19a4a73c403ee43460675` | `dfeb1d8f2d88dabb6ec4cc9a11a4b12afbdd870dd93346ad006cd5aa885a31cb` |
| [`edition-019`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/edition-019) | [`wiki-019`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-019) | [`reader-019`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/reader-019) | `2026-12-26T04:46:30Z` | 252 | `3d2510b5d84179248382e18d7995597390452c722eb1b7b092a98f4ec83083fc` | `1fdaa59d2070d3a0c58d9bc57170b3bfd7a18d581468a237a79d368504036374` |
| [`edition-018`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/edition-018) | [`wiki-018`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-018) | [`reader-018`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/reader-018) | `2026-12-25T22:43:00Z` | 252 | `f484986178a8d2988fd550448b72cfb9bb723f9b07d536f62f3e274e964bc4fb` | `a1bb704508178424c6b0f774c9bf3e488d07b8ad2ccd39b954c08a0eae09a595` |
| [`edition-017`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/edition-017) | [`wiki-017`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-017) | [`reader-017`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/reader-017) | `2026-12-25T10:42:40Z` | 251 | `c10b57816bfc81bcd5cd73b794673f3410e1c1ce009d474230bb7e754c73c868` | `5429bbf473d7e09e9f6273d58f0e77d2d50d67bf61f9efabf8c52f5b67d36cc8` |
| [`edition-016`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/edition-016) | [`wiki-016`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-016) | [`reader-016`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/reader-016) | `2026-12-25T04:38:30Z` | 251 | `3c77614c3e9a5a2466230b46e127973d2188af7c24045e096f9503c6b0dd7d57` | `35d306d6f7f450ef2b09afd4fd39ce6a2d3f485f15ab3ce5535c1b24fc566dc8` |
| [`edition-015`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/edition-015) | [`wiki-015`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-015) | [`reader-015`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/reader-015) | `2026-12-24T23:51:34Z` | 250 | `6b420ab6d095f0aeea90771cbc073ad379393b3f5dce28e9d41888c33bcef91c` | `8c99e189d0e465e04156acb96f2d9cd1e656ee216e8c2bb88568582cda3562bc` |
| [`edition-014`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/edition-014) | [`wiki-014`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-014) | [`reader-014`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/reader-014) | `2026-12-23T09:24:17Z` | 240 | `873152a34db322c67743d029a8c57dee002a1d41ed742bcd8547581a4b21b7c7` | `813a57c53fed587a280307f1874f8f6b4b4c8ada2262971f985450012c585b3a` |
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

Start with the approval statement. Its verified edition selects the inventory and the other 282 members. Compare the identifiers above with the verification output. The README and Git tags help locate the data, while the signatures establish who approved it.

### With Git

```sh
git clone --branch edition-038 https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub.git
cd shrincspl-us-commons-hub
commons fsck
commons hub check
commons show 0428bdc8a50034211e98bf0d3d9cdb9c4c2b81b8a0d8517f99796b2fd7888af1
commons verify 0d5c6d2443184ce9dd770900325fd92073d9db54589b97363d53c770f4a31899
commons verify 03ccf37beec80d3c3c81eac33e040dd5a3802d5e2e3e91fc734182861404cd9c
commons verify sha256:25173bd5f7977807aa762f01edeeac94ac51066410540e7d7bd086eb486e2a1b
```

To check the complete wiki tree, including missing and extra files, use a trusted checkout of the [guide at 79f5fe5a](https://github.com/brandon-eigenlabs/yukon-hub-guide/tree/79f5fe5a71268bc251668dcfc336679833191c8c) alongside the store. Run from the store checkout.

```sh
git fetch origin refs/tags/wiki-038:refs/tags/wiki-038
python3 ../yukon-hub-guide/scripts/verify_hub_and_wiki.py --store . --strict-history --wiki-git-ref wiki-038 --pin 03ccf37beec80d3c3c81eac33e040dd5a3802d5e2e3e91fc734182861404cd9c
```

### Without Git

Download the [edition-038 ZIP](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/archive/refs/tags/edition-038.zip) and extract it. From the directory containing the extracted folder, run the following commands. Adjust the folder name if needed so it points to the directory containing `rc-store`.

```sh
commons init reader
cd reader
commons pull ../shrincspl-us-commons-hub-edition-038
commons fsck
commons verify 03ccf37beec80d3c3c81eac33e040dd5a3802d5e2e3e91fc734182861404cd9c
```

Use the extracted folder because GitHub wraps the store in an extra directory inside the ZIP. Commons may report the README and other control files as unapplied. That is expected.

### Verify the Bitcoin timestamp

The tag preserves the initial state. To check for a later timestamp upgrade of the same approval, use a separate checkout of the latest `next` branch.

```sh
git fetch origin next
git worktree add --detach ../timestamp-reader FETCH_HEAD
cd ../timestamp-reader
commons help anchor headers sync
```

The two worktrees share a Commons header database. Run `commons anchor status` to check `configured`. Set `HEADERS` to the path of a file of contiguous 80-byte mainnet headers.

- **Existing database (`yes`).** Extend the current chain with connecting headers using `commons anchor headers sync --from "$HEADERS"`. Omit both bootstrap flags. Use a separate clone if you want a different trust root.
- **New database (`no`, exit 3).** Choose a trusted retarget boundary before the timestamped block. Independently establish the first 11 headers and the cumulative chainwork **below** that boundary. Set `HEIGHT` to the starting height and `WORK` to that chainwork in hex. Run this command only for the first sync.

```sh
commons anchor headers sync --from "$HEADERS" --bootstrap-height "$HEIGHT" --bootstrap-work "$WORK"
```

After either sync, verify the same approval in `timestamp-reader`.

```sh
commons verify cbfd0e1cbe86a78306f3a2f58ab6251466f8f84de081d2265338cd9acfb3dcd9 --json
```

Check the JSON `time` object for `time_state` equal to `verified`, `quality` equal to `bitcoin`, `network` equal to `mainnet` and at least six confirmations. A valid approval alone does not establish Bitcoin time.

If `time_state` is `verified-historical`, check `commons anchor status` and sync through a fresh tip. Below 144 confirmations, the [pinned defaults](https://github.com/research-common/research-commons/blob/9acf9885ec22147fa160745b83bc6400daf23ac4/internal/btctime/verify.go#L47-L48) require a tip no more than six hours old and a successful sync within the past hour.

## Licensing

Original Markdown syntheses: **`CC-BY-4.0`**. Structured datasets, inventories, BibTeX, CSL-JSON, and semantic graphs: **`CC0-1.0`**. Each file's own terms are in its signed `authored` statement; `NOASSERTION` there means no licence has been granted. Cited papers, Yukon submissions, and benchmark code remain under their respective authors' terms and are never relicensed. What you send in an issue or pull request is under the terms you grant there ([Contribute back](#contribute-back)).
