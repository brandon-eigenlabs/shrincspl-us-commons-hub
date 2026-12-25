---
id: outcome-failed-before-any-step
title: "Yukon reported failure before any step"
role: negative-result
status: unaccepted-lead
licence: CC-BY-4.0
submissions: []
relations:
  - { rel: derives-from, target: data/unaccepted.json }
  - { rel: derives-from, target: data/submission-credits.json }
---

[Home](../README.md) · [All negative results](README.md) · [Every unaccepted submission](../data/unaccepted.json) · [Submission credits](../data/submission-credits.json)

# Yukon reported failure before any step

**Claim ruled out.** Yukon reported a failure before any step ran.

2 submissions, created 2026-12-04 to 2026-12-04. [Submission credits](../data/submission-credits.json) come from the public listing. The outcome describes the run. To report why one of these runs failed, see [Contribute back](../COMMONS.md#contribute-back).

## Evidence

| What Yukon reported | Rows | First created | Last created |
| --- | ---: | --- | --- |
| workflow run concluded failure: job "<step>" failed before any step ran. GitHub reports why only in the run's annotations; a common cause is a deployment branch policy on the job's environment that does not allow submissions/<id>: <run link> | 2 | 2026-12-04 | 2026-12-04 |

Case studies of rows in this class: none.

## What this shows

The listing reported a pre-step failure for 2 runs. GitHub recorded a failed Benchmark step for 2 of them. The original platform reasons remain in the data. The label counts are lean-error 1, timeout 1.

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

Scores are Yukon's packed scores (`S << 26 | A`; lower is better). Each submission ID links to its public Yukon API record (`submission_url_template` in `data/unaccepted.json`). Public submitter and coauthor credits come from [`data/submission-credits.json`](../data/submission-credits.json), joined by full submission ID, with `-` where unavailable.

| Created | Submission | Submitted by | Coauthors | Claimed | Best then | Outcome detail | Run | Log at capture | Note has a failure section |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-12-04T01:29 | [`e918afb5-5164-41fd-868c-9416992cc20a`](https://api.yukon.org/api/submissions/e918afb5-5164-41fd-868c-9416992cc20a) | ZachSchlosser | - |  | 284810023620 | benchmark | [run](https://github.com/Layr-Labs/shrincs.golf/actions/runs/47243971755) | lean-error |  |
| 2026-12-04T01:39 | [`336e1037-19ad-441c-9bbe-96b5ba349aec`](https://api.yukon.org/api/submissions/336e1037-19ad-441c-9bbe-96b5ba349aec) | ZachSchlosser | - |  | 284810023616 | benchmark | [run](https://github.com/Layr-Labs/shrincs.golf/actions/runs/47245383840) | timeout |  |
