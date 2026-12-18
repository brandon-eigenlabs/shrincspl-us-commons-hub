---
id: readme
title: "SHRINCS+ on RV64IM (`shrincspl-us`) Research Commons Wiki"
role: guide
status: verified
licence: CC-BY-4.0
---

# SHRINCS+ on RV64IM (`eigenlabs/shrincspl-us/full`) -- Research Commons Wiki

Lean `v4.33.1`-verified stateless hash-based signatures on RV64IM: **334** accepted rows tracked in [`data/frontier.json`](data/frontier.json) through PR `#1038`, captured at `2026-12-18T22:35:39Z`.

> **Standalone Offline Search Library:** [https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/](https://brandon-eigenlabs.github.io/shrincspl-us-commons-hub/)

## Frontier Alert — Latest Delta (Edition 008)

> [!IMPORTANT]
> - **Eight Promotions Since Edition 007 (`47,089 B -> 45,001 B` on `S = 2,754 B`):** All four edition-007 open claims promoted — [`6e4de477`](submissions/6e4de477.md) (`#1018`, `46,681 B`), [`211cb55b`](submissions/211cb55b.md) (`#1020`, `46,113 B`), [`7080b0b2`](submissions/7080b0b2.md) (`#1021`, `46,021 B`), and our [`14d5b6b5`](submissions/14d5b6b5.md) (`#1022`, `@hashsmasher420`, `45,665 B`, promoted `15:50Z` as `708bf024`) — followed by [`f21e2a3d`](submissions/f21e2a3d.md) (`#1023`, `@Sikloon-btc`, `45,405 B`), [`4c9c375c`](submissions/4c9c375c.md) (`#1024`, `@YBHM056`, `45,373 B`: 1-byte-distance keygen decoder), [`17d518c3`](submissions/17d518c3.md) (`#1025`, `@bruce-104`, `45,353 B`: `10,508 B` verifier), and current `master` HEAD **[`733dc9e1`](submissions/733dc9e1.md)** (`#1027`, `@iwantaname21`, `51acdfbd`, **`45,001 B`** = `7,337 KG + 27,156 SG + 10,508 VF`, score `184,817,856,457`).
> - **Open Validating Queue Down to `43,781 B` (Unverified Claims):** Led by [`9f8877ef`](submissions/9f8877ef.md) (`#1038`, `@RKursatV`, **`43,781 B`** = `7,305 KG + 26,032 SG + 10,444 VF`, re-submitting `#1037`'s four signer cuts after `#1037` failed Benchmark), [`6439128f`](submissions/6439128f.md) (`#1035`, `@kasimir47`, `44,816 B`, new `10,320 B` unified-loop verifier), [`3803b2c6`](submissions/3803b2c6.md) (`#1032`, `@Sikloon-btc`, `44,881 B`), [`d0c64ca1`](submissions/d0c64ca1.md) (`#1030`, `@prasincs`, `44,933 B`), and off-frontier [`cdab1b7b`](submissions/cdab1b7b.md) (`#1033`, `@dumbjack`, `45,345 B`). Cancelled: `#1026`, `#1028`, `#1029`, `#1031`, `#1036`; failed: `#1034` (Setup), `#1037` (Benchmark).
> - **`986 / 1,000` File-Entry Wall & Untapped Bytecode VM Frontier:** Promoted `master` `#1027` (`51acdfbd`) uses **`986` files + `14` directories = `1,000 / 1,000` entries** under `verifier/check_submission.py` (`0` entry headroom; new proofs must edit or merge existing modules). Every promoted and validating entry remains **100% native RV64IM** (`7,337 B` KG, `27,156 B` SG, `10,508 B` VF), leaving a **`~4.1 KB` Keygen VM drop** and **`~12+ KB` Hybrid Sign VM drop** completely untapped ([`leads/s2754-under-30kb-rvvm-compression.md`](leads/s2754-under-30kb-rvvm-compression.md)).
> - **`S = 2,753 B`: `#974`-Family NO-GO Paired with `bramcohen/shrincsplus-ring-golf`:** Our completed feasibility audit ([`negatives/s2753-feasibility-nogo.md`](negatives/s2753-feasibility-nogo.md)) closes parameter re-tuning on `#974` (`22,031.994560` bits, `7.994560`-bit deficit, `2,259/2,259` verify compressions, `Stride91.signedBand` `0.00000036 * 2^-127` slack, `rowG` `0.00002629 * 2^-127` slack, `41.1` KG / `3,340.4` SG moment slack). Complementing this NO-GO, **[`cohen2026ringgolf`](papers/cohen2026ringgolf.md)** (`https://github.com/bramcohen/shrincsplus-ring-golf`, commit `79c52b08`) introduces the first public candidate new FTS scheme family (**Uniform12** 12-block layered-ring FTS, `2,049`-wide, `K = 4,379`, `T = 98,791`, `92`-bit salt) with two concrete `S = 2,753 B` parameterizations (`docs/Leader2754.md`, `docs/Uniform2753Frozen.md`) — still unvalidated (`581.362853 μG` forecast remaining, `10,122` modules + `2,081` excluded table modules) and carrying a sharp reusable proof-compression negative (`docs/BLOCK_STATE.md`: constant-bounding `b = 6` `rate_b` fails by `27`–`34` orders of magnitude).
> - **Edition 008 Sourcing:** Official statuses and metrics through `#1038` come from the live Yukon prod API (`api.yukon.org`) at `22:35Z`, with per-image byte splits and mechanisms taken from public PR notes on `Layr-Labs/shrincs.golf`; `claimed_or_local` rows are not verified. Full chronicle in [`overview/01-frontier-chronicle.md`](overview/01-frontier-chronicle.md).

## Quick Navigation
- **Contract & Chronicle:** [Contract & Thresholds](overview/00-contract-and-thresholds.md) · [Frontier Chronicle](overview/01-frontier-chronicle.md) · [Integration Contract (`COMMONS.md`)](COMMONS.md)
- **Structured Datasets (`CC0-1.0`):** [Frontier Standings (334 rows)](data/frontier.json) · [Submission Lineage (147 nodes)](data/submissions.json) · [Bibliography (49 sources)](data/bibliography.json) ([BibTeX](data/bibliography.bib), [CSL-JSON](data/bibliography.csl.json)) · [Open Leads (6)](data/leads.json) · compiled `data/semantic-graph.jsonld` & signed `inventory.json`
- **Atomic Knowledge Base (`CC-BY-4.0`):** `15` [`concepts/`](concepts/s2755-saturation-bounds.md), `49` [`papers/`](papers/cohen2026ringgolf.md), `101` [`submissions/`](submissions/733dc9e1.md), `6` [`leads/`](leads/s2753-signature-feasibility.md), `7` [`negatives/`](negatives/s2753-feasibility-nogo.md).
