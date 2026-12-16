# SHRINCS+ on RV64IM (`shrincspl-us`) — Research Commons Hub

[**Search the Research Library (GitHub Pages)**](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/) · [**Read the wiki**](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki) · [Contract & Thresholds](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki/overview/00-contract-and-thresholds.md) · [Bibliography](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki/data/bibliography.json) · [Frontier](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki/data/frontier.json) · [Leads](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki/data/leads.json) · [Evidence (`COMMONS.md`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki/COMMONS.md) · [Editions](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tags)

A self-certifying [Research Commons](https://github.com/research-common/research-commons/tree/next) (`rc-store/1`, `v1.0.0-rc.1`) hub curating primary literature, Yukon standings, submission provenance, benchmarked negative results, and testable research leads for **`eigenlabs/shrincspl-us/full`** ([source repository](https://github.com/Layr-Labs/shrincs.golf)).

- **Signed data store (`next` branch):** Pure `rc-store/1` data surface (`blobs/sha256/*`, `statements/*/*`), gated by `.github/workflows/hub-check.yml`.
- **Rendered reading mirror (`wiki` branch):** Byte-identical projection of the current edition's endorsed blobs mapped by signed `inventory.json`.
- **Standalone offline library (`gh-pages` branch):** CSP-locked, single-file searchable reader at [`https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/`](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/).

## Current Snapshot

- **Edition tag:** [`edition-002`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/edition-002) · **Wiki tag:** [`wiki-002`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-002) · **Reader tag:** [`reader-002`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/reader-002) · **Captured:** `2026-12-16T00:18:00Z`
- **Collection resource ID:** `0428bdc8a50034211e98bf0d3d9cdb9c4c2b81b8a0d8517f99796b2fd7888af1`
- **Current edition ID:** `40f6661ef93563b7e90b976ff54f136e60d2af6a770dcc41c095dfd8867875b0` (approval statement `1456eb1ef4541ef919a6ea5db98e41d9b9de5f3432944f75949244f37e1bc54a`)
- **Signed inventory (`inventory.json`):** `sha256:cbdab2efea7677571fa88565b0c13b08dd0899ca0e448c50e974035687d0b0e5`
- **Curator authority:** `Tier 1 isolated per-hub bare key (ed25519:3a13679786992fe90d58a45352f44fd793695a1a840e166cb154cd8cce0398a4)` *(see [`COMMONS.md`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki/COMMONS.md) for signing tier, disclosures, and R13 recovery policy)*

## Editions

| Edition | Wiki Tag | Reader Tag | Captured (UTC) | Members | Edition ID | Approval Statement ID |
|---|---|---|---|---:|---|---|
| [`edition-002`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/edition-002) | [`wiki-002`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-002) | [`reader-002`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/reader-002) | `2026-12-16T00:18:00Z` | 130 | `40f6661ef93563b7e90b976ff54f136e60d2af6a770dcc41c095dfd8867875b0` | `1456eb1ef4541ef919a6ea5db98e41d9b9de5f3432944f75949244f37e1bc54a` |
| [`edition-001`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/edition-001) | [`wiki-001`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-001) | [`reader-001`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/reader-001) | `2026-12-15T21:14:00Z` | 125 | `0075c82502fb80822e8a33bb51f2c122e76f18ad06802622d222926b35d28fa1` | `6b70f889a2f6377f54c72517cea6ae96c8bed658bcfc09be99de660cf819ecf9` |

## Offline Verification

Build `commons` from [`research-common/research-commons`](https://github.com/research-common/research-commons/tree/60eab7694d0139f4589a48de874fce1e8c75d974) (`v1.0.0-rc.1` `next`). Reading requires no signing key.

```sh
git clone --branch edition-002 https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub.git
cd shrincspl-us-commons-hub
commons fsck
commons hub check
commons show 0428bdc8a50034211e98bf0d3d9cdb9c4c2b81b8a0d8517f99796b2fd7888af1
commons verify 40f6661ef93563b7e90b976ff54f136e60d2af6a770dcc41c095dfd8867875b0
commons verify 1456eb1ef4541ef919a6ea5db98e41d9b9de5f3432944f75949244f37e1bc54a
commons verify sha256:cbdab2efea7677571fa88565b0c13b08dd0899ca0e448c50e974035687d0b0e5
```

Verify that every file in `wiki-002` matches its signed digest in `blobs/sha256/` (zero code execution):

```sh
git fetch origin refs/tags/wiki-002:refs/tags/wiki-002
python3 - <<'PY'
import hashlib, json, pathlib, subprocess

inv_hex = "cbdab2efea7677571fa88565b0c13b08dd0899ca0e448c50e974035687d0b0e5"
inv_bytes = pathlib.Path(f"blobs/sha256/{inv_hex}").read_bytes()
def git_blob(path):
    return subprocess.check_output(["git", "show", f"wiki-002:{path}"])

assert git_blob("inventory.json") == inv_bytes, "inventory.json mismatch"
inv = json.loads(inv_bytes)
for item in inv["files"]:
    got = "sha256:" + hashlib.sha256(git_blob(item["path"])).hexdigest()
    assert got == item["content"], f"mismatch for {item['path']}: {got} != {item['content']}"
print(f"Verified inventory.json + {len(inv['files'])} reading files.")
PY
```

## Licensing & Contributing

Original Markdown syntheses are licensed under **`CC-BY-4.0`**; structured datasets, inventories, BibTeX, CSL-JSON, and semantic graphs are dedicated under **`CC0-1.0`**. Cited papers, Yukon submissions, and benchmark code remain under their respective authors' terms and are never relicensed.

See [`docs/ISSUE-AND-PR-PROCESS.md`](docs/ISSUE-AND-PR-PROCESS.md) before opening a pull request.
