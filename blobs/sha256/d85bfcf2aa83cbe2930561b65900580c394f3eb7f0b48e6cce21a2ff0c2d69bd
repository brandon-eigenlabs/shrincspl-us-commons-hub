---
id: rv64im-ntt-two-stage-redundant-residues
title: "Two-Stage Scalar RV64IM NTT Kernels With Certified Redundant Residues"
role: lead
status: proof-obligation
licence: CC-BY-4.0
cites: [harvey2014butterfly, zhang2025rvntt, huang2022plantard]
submissions: [9ed622a4-72be-4805-a59b-469983948fc3, 3375e3b0-152b-4b72-a759-d4b166131acf, c94168b8-0819-4768-9bb2-df976907ed83, dc727805-0d21-4b3f-aa9a-54e4767a7bc4, d9916584-24fa-4605-9904-af085e1603a3, 5db344de-6415-49c4-8fb7-550a337309ad, 660909c8-3006-4ddc-92c1-97e517296dec, dd813227-f58e-4a34-b7cc-6f5ca8f19b38, 34f76a52-2651-4f3f-ae11-f2f0e1e40eeb, 219e7f7e-74e5-4247-8ba1-b7e5d4d23124, bca2e66c-d209-457e-9eb0-f77b9e7ae157, 938354f3-d150-4ad8-a435-0d1fbba0f0df, ae797a6c-be4a-4812-8e15-c35c8e25e292, e783f359-9d68-4931-bbf8-898e0e75cbe2, e33024db-a598-4789-8031-9f52a60c6265, 86d9d374-eda3-4770-96d1-5f5cc1265e31, 9bdfa959-266d-4ce5-95ad-ed984925b2a9, 8dda8cf8-fe28-4eba-9b20-5618ef960a6d, d6e1d4c4-7c81-40c9-9de1-feb3c5737779]
relations:
  - { rel: bounds, target: overview/00-contract-and-thresholds.md }
  - { rel: motivates, target: concepts/rv64im-superoptimization-catalog.md }
  - { rel: motivates, target: concepts/signer-cycle-budget-mfts.md }
  - { rel: motivates, target: concepts/lean4-kernel-replay-hygiene.md }
  - { rel: related, target: concepts/literature-cluster-synthesis.md }
  - { rel: related, target: submissions/9ed622a4.md }
  - { rel: related, target: submissions/3375e3b0.md }
  - { rel: related, target: submissions/c94168b8.md }
  - { rel: related, target: submissions/dc727805.md }
  - { rel: related, target: submissions/d9916584.md }
  - { rel: related, target: submissions/5db344de.md }
  - { rel: related, target: submissions/660909c8.md }
  - { rel: related, target: submissions/dd813227.md }
  - { rel: related, target: submissions/34f76a52.md }
  - { rel: related, target: submissions/219e7f7e.md }
  - { rel: related, target: submissions/bca2e66c.md }
  - { rel: related, target: submissions/938354f3.md }
  - { rel: related, target: submissions/ae797a6c.md }
  - { rel: related, target: submissions/e783f359.md }
  - { rel: related, target: submissions/e33024db.md }
  - { rel: related, target: submissions/86d9d374.md }
  - { rel: related, target: submissions/9bdfa959.md }
  - { rel: related, target: submissions/8dda8cf8.md }
  - { rel: related, target: submissions/d6e1d4c4.md }
  - { rel: related, target: data/unaccepted.json }
---

# Two-Stage Scalar RV64IM NTT Kernels With Certified Redundant Residues

> **Navigation:** [Home](../README.md) · [Leads JSON](../data/leads.json) · [Literature Cluster Synthesis](../concepts/literature-cluster-synthesis.md) · [Bibliography (`92` sources)](../data/bibliography.json)

- **Lead ID:** `rv64im-ntt-two-stage-redundant-residues`
- **Lead State (`data/leads.json`):** `proof-obligation`
- **Cited Primary Works (`data/bibliography.json`):** `harvey2014butterfly`, `zhang2025rvntt`, `huang2022plantard`
- **Linked Concepts:** [`rv64im-superoptimization-catalog`](../concepts/rv64im-superoptimization-catalog.md), [`signer-cycle-budget-mfts`](../concepts/signer-cycle-budget-mfts.md), [`lean4-kernel-replay-hygiene`](../concepts/lean4-kernel-replay-hygiene.md)

## Hypothesis & Historical `S = 2,753 B` Baseline *(Historical Scope Only; Active `#1` Shifted in Edition 044 to `S = 2,741 B` `d6e1d4c4`)*

Harvey's "Section 3, Algorithm 3 and Theorem 2" and Zhang et al.'s "Section 5, Dilithium NTT on RV64IM" motivate a compact two-stage NTT kernel that retains bounded redundant residues between consecutive signer butterfly stages. Combining the stage loops and eliminating intermediate canonicalization may reduce native signer size by at least 96 B while decreasing worst-case signing cycles. Against edition-040 promoted #1 938354f3 (A = 23,411 B; historically calibrated against edition-039 bca2e66c at 23,425 B, edition-038 219e7f7e at 23,491 B, edition-037 34f76a52 at 23,497 B, edition-036 660909c8 at 23,659 B, edition-035 d9916584 at 23,679 B, edition-034 dc727805 at 23,695 B, edition-032 c94168b8 at 23,875 B, and edition-030 9ed622a4 at 24,687 B), target net savings are >= 96 B (<= 23,315 B). Diagnostic note from promoted public submission 3375e3b0-152b-4b72-a759-d4b166131acf (officially accepted and promoted at 23,891 B in edition 032, superseded by c94168b8 at 23,875 B, whose public note reports a data-only signer-disk change with unchanged 3,082w native signer code; submitter-reported diagnostic from 3375e3b0's public note, not an independent local disassembly): all 69 logical NTT words (276 B at 0x1210-0x1320: 45 butterfly + 24 column-product) execute post-0x1474 inside its native Signer suffix (startup table gen has 0 native rows), setting a submitter-reported 276 B upper scope ceiling on NttRun.lean rewrites pending independent disassembly.

## Test Protocol

Extract the actual SHRINCS+ NTT moduli, twiddle representations, stage schedules, and current reduction kernels. Check Harvey's modulus condition against beta = 2^64 and derive exact intermediate bounds for each modulus. Implement paired-stage RV64IM butterflies using MUL, MULHU, shifts, additions, and subtractions. Compare modified Shoup reduction, signed Plantard reduction where its range conditions hold, and the baseline arithmetic. Measure assembled instructions, twiddle storage, register pressure, spills, and worst-case cycles. Differentially test complete forward and inverse transforms, including boundary representatives and maximal intermediate values.

## Proof & Resource Obligation

Prove modular congruence, redundant-residue bounds at every stage boundary, unsigned or signed multiplication correctness, absence of unintended overflow, and equality of canonical transform outputs. Prove the paired-stage machine-code contract and compose it with the existing signer correctness theorem. The design avoids s2754-whole-signer-vm-cycle-nogo by retaining native arithmetic execution without interpreter dispatch. It avoids codewmeanthy-last-le-oom-exit139 through reusable per-butterfly range lemmas and bounded stage composition. Require Lean 4.33.1 kernel replay, only the permitted standard axioms, and <= 32 MiB source.

## Stop Criteria

Reject arithmetic variants whose modulus-specific range inequalities cannot be proved. Reject the integrated prototype if additional twiddle constants or register spills reduce net savings below 96 B (<= 1,252,840 B against active edition-044 S = 2,741 B #1 d6e1d4c4; historically <= 1,176,296 B against S = 2,745 B Poplar 8dda8cf8, <= 1,180,296 B against S = 2,746 B Linden 9bdfa959; historically on S = 2,753 B: <= 23,315 B against edition-040 938354f3, historically <= 23,329 B against edition-039 bca2e66c, <= 23,395 B against edition-038 219e7f7e, <= 23,401 B against edition-037 34f76a52, <= 23,563 B against edition-036 660909c8, <= 23,583 B against edition-035 d9916584, <= 23,599 B against edition-034 dc727805, <= 23,779 B against edition-032 c94168b8, and <= 24,591 B against edition-030 9ed622a4), worst-case signing cycles fail to improve, signing reaches 2^36 cycles, S exceeds 2,741 B (historically 2,745 B / 2,746 B / 2,747 B / 2,753 B), C exceeds 200 * S (548,200 on active S = 2,741 B #1 d6e1d4c4; historically 549,000 on S = 2,745 B / 549,200 on S = 2,746 B / 549,400 on S = 2,747 B / 550,600 on S = 2,753 B), or the complete proof fails kernel replay.

> **Edition 034 standing note (`2026-12-30T22:44:30Z`):** Active thresholds above are rebased onto promoted `#1` [`dc727805`](../submissions/dc727805.md) (`23,695 B`, submitter-reported `2,436 B` KG [`117w` code + `1,968 B` data] / `14,678 B` SG [`107w` host + `1,200 B` tape + `2,957w` suffix + `1,222 B` disk] / `6,581 B` VF [`1,409w` code + `945 B` disk]); earlier `3375e3b0` / `c94168b8` diagnostics above remain historical pending fresh disassembly on `dc727805`.

> **Edition 035 standing note (`2026-12-31T04:44:36Z`):** Active thresholds above are rebased onto promoted `#1` [`d9916584`](../submissions/d9916584.md) (`23,679 B`, submitter-reported `2,436 B` KG [`117w` code + `1,968 B` data] / `14,662 B` SG [`107w` host + `1,200 B` tape + `2,957w` suffix + `1,206 B` disk] / `6,581 B` VF [`1,409w` code + `945 B` disk]); earlier `3375e3b0` / `c94168b8` diagnostics above remain historical pending fresh disassembly on `d9916584`.

> **Edition 036 standing note (`2026-12-31T10:43:56Z`):** Active thresholds above are rebased onto promoted `#1` [`660909c8`](../submissions/660909c8.md) (`23,659 B`, submitter-reported `2,436 B` KG / `14,650 B` SG / `6,573 B` VF); earlier `3375e3b0` / `c94168b8` diagnostics above remain historical pending fresh disassembly on `660909c8`.

> **Edition 037 standing note (`2026-12-31T16:44:52Z`):** Active thresholds above are rebased onto promoted `#1` [`34f76a52`](../submissions/34f76a52.md) (`23,497 B`, submitter-reported `2,436 B` KG / `14,496 B` SG / `6,565 B` VF); earlier diagnostics above remain historical pending fresh disassembly on `34f76a52`.

> **Edition 038 standing note (`2026-12-31T22:44:50Z`):** Active thresholds above are rebased onto promoted `#1` [`219e7f7e`](../submissions/219e7f7e.md) (`23,491 B`, submitter-reported `2,436 B` KG / `14,490 B` SG / `6,565 B` VF); earlier diagnostics above remain historical pending fresh disassembly on `219e7f7e`.

> **Edition 039 standing note (`2027-01-01T04:45:03Z`):** Active thresholds above are rebased onto promoted `#1` [`bca2e66c`](../submissions/bca2e66c.md) (`23,425 B`, submitter-reported `2,436 B` KG / `14,444 B` SG / `6,545 B` VF); earlier diagnostics above remain historical pending fresh disassembly on `bca2e66c`.

> **Edition 040 standing note (`2027-01-01T10:44:33Z`):** Active thresholds above are rebased onto promoted `#1` [`938354f3`](../submissions/938354f3.md) (`23,411 B`, promoted-commit-verified `2,436 B` KG / `14,438 B` SG / `6,537 B` VF); earlier diagnostics above remain historical pending fresh disassembly on `938354f3`.

> **Edition 041 scope shift (`2027-01-01T16:44:40Z`):** On `S = 2,753 B`, [`ae797a6c`](../submissions/ae797a6c.md) promoted at `23,318 B` and [`e783f359`](../submissions/e783f359.md) verified at `23,257 B` (`accepted`, `superseded`), while overall `#1` moved to **`S = 2,747 B`** ([`e33024db`](../submissions/e33024db.md), `Birch`, `A = 1,170,416 B`, `C = 531,484 <= 549,400`, score `184,349,219,824`). The `S = 2,753 B` stop thresholds above are now historical only; active leaderboard improvement requires porting these techniques onto `S = 2,747 B` (`Birch`, where validating `86d9d374` tests `A = 425,664 B`) or `S <= 2,746 B`.

> **Edition 042 update (`2027-01-01T22:44:07Z`):** [`86d9d374`](../submissions/86d9d374.md) compressed `Birch` (`S = 2,747 B`) to `425,664 B`, and overall `#1` moved again to **`S = 2,746 B`** ([`9bdfa959`](../submissions/9bdfa959.md), `Linden`, `A = 1,180,392 B`, `C = 549,200 <= 549,200` [`0` slack], score `184,282,120,936`; validating `8dda8cf8` tests `S = 2,745 B` `Poplar` and `6dff4994` tests `Linden` compression). All historical `S = 2,753 B` byte figures in the body above are historical reference only; active leaderboard improvement requires porting onto `S = 2,746 B` (`Linden`) or `S <= 2,745 B`.

> **Edition 043 update (`2027-01-02T04:44:31Z`):** Promoted `#1` remains [`9bdfa959`](../submissions/9bdfa959.md) (`S = 2,746 B`, `A = 1,180,392 B`, `C = 549,200`, score `184,282,120,936`); prior validating `6dff4994` was cancelled, while `6` active contenders spanning `S = 2,746..2,740 B` (`8dda8cf8`, `755ee87c`, `d6e1d4c4`, `717d5968`, `ee2a8374`, `74fe2107`) are validating (strictly unverified).

> **Edition 044 update (`2027-01-02T10:44:13Z`):** Promoted `#1` jumped to [`d6e1d4c4`](../submissions/d6e1d4c4.md) (`S = 2,741 B`, `A = 1,252,936 B`, `C = 548,200` [`0` slack], score `183,946,649,160`) after intermediate `Poplar` [`8dda8cf8`](../submissions/8dda8cf8.md) (`S = 2,745 B`); active leaderboard scoring requires porting onto `S = 2,741 B` (`d6e1d4c4`) or `S <= 2,740 B`, while `6` new contenders spanning `S = 2,741..2,739 B` (`40111d5f`, `411bb440`, `95d19b12`, `3930d2c7`, `bda2a439`, `7bba77b0`) are validating (strictly unverified).
