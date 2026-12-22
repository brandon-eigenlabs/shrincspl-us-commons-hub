---
id: cold-run-fold-2pow36-overflow
title: "Cold Coefs + SG_sm Without M_FTS Reduction Overflows < 2^36 HybRun Budget (-2.62 B Deficit)"
role: negative-result
status: refuted-negative
licence: CC-BY-4.0
cites: [huelsing2022recovering]
submissions: [fbacfd10-352b-4f4e-81e0-8bc1484c002b, 96230b51-e969-4ab6-9348-de56b9ba9522]
relations:
  - { rel: bounds, target: concepts/signer-cycle-budget-mfts.md }
  - { rel: motivates, target: leads/code-coefs-seed-d-vm-demotion.md }
---

# Cold Coefs + SG_sm Without M_FTS Reduction Overflows < 2^36 HybRun Budget (-2.62 B Deficit)

> **Navigation:** [Home](../README.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Quantitative Diagnosis & Counterexample

Measured in `b4_sign/B4_VERIFY_REPORT.md` (`sign_clean_rc_v2` v1 `11,769 B` at `M_FTS = 66M`): total provable credits (`174.1M + 31*66M + 42*4,842,785*26`) equal **`+7.508 B`** cycles (`PC_NAT=58`, `229`-cyc static `try_loop`), whereas leaving `bbo_chain/merge` (`101M`), `SG_sm` (`82M`), and `coefs` (`55M + 19M`) cold in `SgVm` costs **`10.13B-11.6B`** cycles across `26` attempts -- a **`-2.62 B` provable deficit** vs `2^36`. Resolved by lowering `M_FTS` (`66M -> 37.28M`, `+7.47 B` cycles) and keeping `NAT_coefs` (`81w`) + `NAT_run_fold` (`81w`) + hoisted `NAT_try_loop` (`206` cyc) native (`+5.64B-6.65B` spare).
