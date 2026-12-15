# SHRINCS+ on RV64IM (`shrincspl-us`) — Research Commons Hub

[**Read the wiki**](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki) · [Contract & Thresholds](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki/overview/00-contract-and-thresholds.md) · [Bibliography](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki/data/bibliography.json) · [Frontier](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki/data/frontier.json) · [Leads](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki/data/leads.json) · [Evidence (`COMMONS.md`)](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki/COMMONS.md) · [Editions](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tags)

A self-certifying [Research Commons](https://github.com/research-common/research-commons/tree/next) (`rc-store/1`, `v1.0.0-rc.1`) hub curating primary literature, Yukon standings, submission provenance, benchmarked negative results, and testable research leads for **`eigenlabs/shrincspl-us/full`** ([source repository](https://github.com/Layr-Labs/shrincs.golf)).

- **Signed data store (`next` branch):** Pure `rc-store/1` data surface (`blobs/sha256/*`, `statements/*/*`), gated by `.github/workflows/hub-check.yml`.
- **Rendered reading mirror (`wiki` branch):** Byte-identical projection of the current edition's endorsed blobs mapped by signed `inventory.json`.

## Current Snapshot

- **Edition tag:** [`edition-001`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/edition-001) · **Wiki tag:** [`wiki-001`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-001) · **Captured:** `2026-12-15T21:14:00Z`
- **Collection resource ID:** `0428bdc8a50034211e98bf0d3d9cdb9c4c2b81b8a0d8517f99796b2fd7888af1`
- **Current edition ID:** `0075c82502fb80822e8a33bb51f2c122e76f18ad06802622d222926b35d28fa1` (approval statement `6b70f889a2f6377f54c72517cea6ae96c8bed658bcfc09be99de660cf819ecf9`)
- **Signed inventory (`inventory.json`):** `sha256:7b4c8c58abdee995a9b8c667633dca7bcce9dab180323ac547f639fc0a9f3747`
- **Curator authority:** `Tier 1 isolated per-hub bare key (ed25519:3a13679786992fe90d58a45352f44fd793695a1a840e166cb154cd8cce0398a4)` *(see [`COMMONS.md`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/blob/wiki/COMMONS.md) for signing tier, disclosures, and R13 recovery policy)*

## Editions

| Edition | Wiki Tag | Captured (UTC) | Members | Edition ID | Approval Statement ID |
|---|---|---|---:|---|---|
| [`edition-001`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/edition-001) | [`wiki-001`](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-001) | `2026-12-15T21:14:00Z` | 125 | `0075c82502fb80822e8a33bb51f2c122e76f18ad06802622d222926b35d28fa1` | `6b70f889a2f6377f54c72517cea6ae96c8bed658bcfc09be99de660cf819ecf9` |

## Offline Verification

Build `commons` from [`research-common/research-commons`](https://github.com/research-common/research-commons/tree/60eab7694d0139f4589a48de874fce1e8c75d974) (`v1.0.0-rc.1` `next`). Reading requires no signing key.

```sh
git clone --branch edition-001 https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub.git
cd shrincspl-us-commons-hub
commons fsck
commons hub check
commons show 0428bdc8a50034211e98bf0d3d9cdb9c4c2b81b8a0d8517f99796b2fd7888af1
commons verify 0075c82502fb80822e8a33bb51f2c122e76f18ad06802622d222926b35d28fa1
commons verify 6b70f889a2f6377f54c72517cea6ae96c8bed658bcfc09be99de660cf819ecf9
commons verify sha256:7b4c8c58abdee995a9b8c667633dca7bcce9dab180323ac547f639fc0a9f3747
```

Verify that every file in `wiki-001` matches its signed digest in `blobs/sha256/` (zero code execution):

```sh
git fetch origin refs/tags/wiki-001:refs/tags/wiki-001
python3 - <<'PY'
import hashlib, json, pathlib, subprocess

inv_hex = "7b4c8c58abdee995a9b8c667633dca7bcce9dab180323ac547f639fc0a9f3747"
inv_bytes = pathlib.Path(f"blobs/sha256/{inv_hex}").read_bytes()
def git_blob(path):
    return subprocess.check_output(["git", "show", f"wiki-001:{path}"])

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
