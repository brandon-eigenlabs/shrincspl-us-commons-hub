---
id: outcome-failed-before-any-step
title: "Yukon reported failure before any step"
role: negative-result
status: unaccepted-lead
licence: CC-BY-4.0
submissions: []
relations:
  - { rel: derives-from, target: data/unaccepted.json }
---

[Home](../README.md) · [All negative results](README.md) · [Every unaccepted submission](../data/unaccepted.json)

# Yukon reported failure before any step

**Claim ruled out.** The literal interpretation that no steps ran. Both jobs reached Benchmark.

2 submissions, created 2026-12-04 to 2026-12-04. Rows name no one. To report why one of these runs failed, see [Contribute back](../COMMONS.md#contribute-back).

## Evidence

| What Yukon reported | Rows | First created | Last created |
| --- | ---: | --- | --- |
| workflow run concluded failure: job "<step>" failed before any step ran. GitHub reports why only in the run's annotations; a common cause is a deployment branch policy on the job's environment that does not allow submissions/<id>: <run link> | 2 | 2026-12-04 | 2026-12-04 |

Case studies of rows in this class: none.

## What this shows

Yukon grouped these runs under a pre-step failure. Each linked GitHub job lists 16 steps and a failed Benchmark step. The original reasons remain in the rows for reproducibility. The two cached log labels are lean-error and timeout.

## When to revisit

Revisit the classification if Yukon revises its reasons or GitHub updates the job records.

## What remains open

The cause of the discrepancy between the listing and the job records remains unknown.

If you tested one of these approaches, or know why one of these runs failed, see [Contribute back](../COMMONS.md#contribute-back).

## Reproduce the list

```bash
jq -c '.rows[] | select(.outcome_class == "failed-before-any-step")' data/unaccepted.json
```

## Every submission in this class

Scores are Yukon's packed scores (`S << 26 | A`; lower is better). Submissions are plain IDs: Yukon has no public submission page to link.

| Created | Submission | Claimed | Best then | Outcome detail | Run | Log at capture | Note has a failure section |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-12-04T01:29 | `e918afb5-5164-41fd-868c-9416992cc20a` |  | 284810023620 | benchmark | [run](https://github.com/Layr-Labs/shrincs.golf/actions/runs/47243971755) | lean-error |  |
| 2026-12-04T01:39 | `336e1037-19ad-441c-9bbe-96b5ba349aec` |  | 284810023616 | benchmark | [run](https://github.com/Layr-Labs/shrincs.golf/actions/runs/47245383840) | timeout |  |
