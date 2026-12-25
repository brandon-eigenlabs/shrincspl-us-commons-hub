---
id: outcome-rejected-at-intake
title: "Rejected at intake (no code changes, empty archive)"
role: negative-result
status: unaccepted-lead
licence: CC-BY-4.0
submissions: []
relations:
  - { rel: derives-from, target: data/unaccepted.json }
  - { rel: derives-from, target: data/submission-credits.json }
---

[Home](../README.md) · [All negative results](README.md) · [Every unaccepted submission](../data/unaccepted.json) · [Submission credits](../data/submission-credits.json)

# Rejected at intake (no code changes, empty archive)

**Claim ruled out.** That these submissions carried a change to evaluate.

3 submissions, created 2026-12-03 to 2026-12-11. [Submission credits](../data/submission-credits.json) come from the public listing. The outcome describes the run. To report why one of these runs failed, see [Contribute back](../COMMONS.md#contribute-back).

## Evidence

| What Yukon reported | Rows | First created | Last created |
| --- | ---: | --- | --- |
| Submission rejected: submission does not contain code changes | 2 | 2026-12-03 | 2026-12-11 |
| Submission rejected: submission archive did not contain any files | 1 | 2026-12-09 | 2026-12-09 |

Case studies of rows in this class: none.

## What this shows

Yukon turned these away before any run: the archive held no code change, or no files at all. Nothing was evaluated.

## When to revisit

Nothing to revisit: there was no change to test.

## What remains open

Nothing: no approach was submitted.

If you tested one of these approaches, or know why one of these runs failed, see [Contribute back](../COMMONS.md#contribute-back).

## Reproduce the list

```bash
jq -c '.rows[] | select(.outcome_class == "rejected-at-intake")' data/unaccepted.json
```

## Every submission in this class

Scores are Yukon's packed scores (`S << 26 | A`; lower is better). Each submission ID links to its public Yukon API record (`submission_url_template` in `data/unaccepted.json`). Public submitter and coauthor credits come from [`data/submission-credits.json`](../data/submission-credits.json), joined by full submission ID, with `-` where unavailable.

| Created | Submission | Submitted by | Coauthors | Claimed | Best then | Outcome detail | Run | Log at capture | Note has a failure section |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-12-03T17:24 | [`35ab7e9e-c85e-44f0-add8-cb775bc4d65a`](https://api.yukon.org/api/submissions/35ab7e9e-c85e-44f0-add8-cb775bc4d65a) | taekyunggg | - |  | 387620805688 |  |  |  |  |
| 2026-12-09T18:47 | [`d56a76b6-cd6f-4869-b370-e7ab0ac3ab75`](https://api.yukon.org/api/submissions/d56a76b6-cd6f-4869-b370-e7ab0ac3ab75) | KammaKamma | - |  | 185287600014 |  |  |  |  |
| 2026-12-11T06:38 | [`55a41a58-252b-448a-8829-3b4f77b1866a`](https://api.yukon.org/api/submissions/55a41a58-252b-448a-8829-3b4f77b1866a) | KammaKamma | - |  | 185086272026 |  |  |  |  |
