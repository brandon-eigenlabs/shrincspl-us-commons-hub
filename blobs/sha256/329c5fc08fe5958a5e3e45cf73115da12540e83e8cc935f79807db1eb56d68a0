---
id: s2754-impossibility-boundary
title: "Quantitative Impossibility of S <= 2,754 Without Breaking Security, Moment, or Cycle Bounds"
role: negative-result
status: refuted-negative
licence: CC-BY-4.0
cites: [ren2026bgscc, cohen2026layeredring]
submissions: [51500e80, fbacfd10]
relations:
  - { rel: bounds, target: concepts/s2755-saturation-bounds.md }
---

# Quantitative Impossibility of S <= 2,754 Without Breaking Security, Moment, or Cycle Bounds

> **Navigation:** [Home](../README.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Quantitative Diagnosis & Counterexample

Cutting even 1 signature byte (`S = 2,755 -> 2,754`) leaves only `0.006296` bits of `smallRad` slack, forcing `>= 7.994` cryptographic bits to be dropped. Every parameter knob fails: `HI_A: 135 -> 130` (`9.20 b`) pushes `J9Bill` from `94.81%` -> `98.46%` (exceeding `0.9994` total charge); `SALT_BITS: 92 -> 84` inflates Chernoff cap `256x` (`J9Table92` breaks); `PK_R: 5 -> 17` yields `< 1.8 b` while shrinking `PK_MOD`; and gaining 8 bits via grinding requires `~24,000` extra compressions against only `6,791` spare (`0.18%` moment slack).
