---
id: rv64im-ntt-two-stage-redundant-residues
title: "Two-Stage Scalar RV64IM NTT Kernels With Certified Redundant Residues"
role: lead
status: proof-obligation
licence: CC-BY-4.0
cites: [harvey2014butterfly, zhang2025rvntt, huang2022plantard]
submissions: [9ed622a4-72be-4805-a59b-469983948fc3, 3375e3b0-152b-4b72-a759-d4b166131acf]
relations:
  - { rel: bounds, target: overview/00-contract-and-thresholds.md }
  - { rel: motivates, target: concepts/rv64im-superoptimization-catalog.md }
  - { rel: motivates, target: concepts/signer-cycle-budget-mfts.md }
  - { rel: motivates, target: concepts/lean4-kernel-replay-hygiene.md }
  - { rel: related, target: concepts/literature-cluster-synthesis.md }
  - { rel: related, target: submissions/9ed622a4.md }
  - { rel: related, target: data/unaccepted.json }
---

# Two-Stage Scalar RV64IM NTT Kernels With Certified Redundant Residues

> **Navigation:** [Home](../README.md) · [Leads JSON](../data/leads.json) · [Literature Cluster Synthesis](../concepts/literature-cluster-synthesis.md) · [Bibliography (`92` sources)](../data/bibliography.json)

- **Lead ID:** `rv64im-ntt-two-stage-redundant-residues`
- **Lead State (`data/leads.json`):** `proof-obligation`
- **Cited Primary Works (`data/bibliography.json`):** `harvey2014butterfly`, `zhang2025rvntt`, `huang2022plantard`
- **Linked Concepts:** [`rv64im-superoptimization-catalog`](../concepts/rv64im-superoptimization-catalog.md), [`signer-cycle-budget-mfts`](../concepts/signer-cycle-budget-mfts.md), [`lean4-kernel-replay-hygiene`](../concepts/lean4-kernel-replay-hygiene.md)

## Hypothesis & Edition 030 Baseline (`9ed622a4`, `A = 24,687 B`)

Harvey's "Section 3, Algorithm 3 and Theorem 2" and Zhang et al.'s "Section 5, Dilithium NTT on RV64IM" motivate a compact two-stage NTT kernel that retains bounded redundant residues between consecutive signer butterfly stages. Combining the stage loops and eliminating intermediate canonicalization may reduce native signer size by at least 96 B while decreasing worst-case signing cycles. Against edition-030 promoted #1 9ed622a4 (A = 24,687 B), target net savings are >= 96 B (<= 24,591 B). Candidate-specific diagnostic note from validating public submission 3375e3b0-152b-4b72-a759-d4b166131acf (submitter-reported on its own 23,891 B validating image, pending official verification and not an independent local disassembly of promoted 9ed622a4): all 69 logical NTT words (276 B at 0x1210-0x1320: 45 butterfly + 24 column-product) execute post-0x1474 inside its native Signer suffix (startup table gen has 0 native rows), setting a candidate-reported 276 B upper scope ceiling on NttRun.lean rewrites pending independent audit of promoted 9ed622a4.

## Test Protocol

Extract the actual SHRINCS+ NTT moduli, twiddle representations, stage schedules, and current reduction kernels. Check Harvey's modulus condition against beta = 2^64 and derive exact intermediate bounds for each modulus. Implement paired-stage RV64IM butterflies using MUL, MULHU, shifts, additions, and subtractions. Compare modified Shoup reduction, signed Plantard reduction where its range conditions hold, and the baseline arithmetic. Measure assembled instructions, twiddle storage, register pressure, spills, and worst-case cycles. Differentially test complete forward and inverse transforms, including boundary representatives and maximal intermediate values.

## Proof & Resource Obligation

Prove modular congruence, redundant-residue bounds at every stage boundary, unsigned or signed multiplication correctness, absence of unintended overflow, and equality of canonical transform outputs. Prove the paired-stage machine-code contract and compose it with the existing signer correctness theorem. The design avoids s2754-whole-signer-vm-cycle-nogo by retaining native arithmetic execution without interpreter dispatch. It avoids codewmeanthy-last-le-oom-exit139 through reusable per-butterfly range lemmas and bounded stage composition. Require Lean 4.33.1 kernel replay, only the permitted standard axioms, and <= 32 MiB source.

## Stop Criteria

Reject arithmetic variants whose modulus-specific range inequalities cannot be proved. Reject the integrated prototype if additional twiddle constants or register spills reduce net savings below 96 B (<= 24,591 B against edition-030 9ed622a4), worst-case signing cycles fail to improve, signing reaches 2^36 cycles, S exceeds 2,753 B, C exceeds 550,600, or the complete proof fails kernel replay.
