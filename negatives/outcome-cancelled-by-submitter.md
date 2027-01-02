---
id: outcome-cancelled-by-submitter
title: "Cancelled by the submitter"
role: negative-result
status: unaccepted-lead
licence: CC-BY-4.0
submissions: [fbacfd10-352b-4f4e-81e0-8bc1484c002b, af0327b7-657d-4165-8705-000ee3161fde, 4fb0a7a7-0582-4842-8d2b-72fbccc29724, b8ec7f0c-8440-4515-a8ae-7bb7b0c96dd7, 4812213d-9e6d-40a0-bdc6-3eac07c830b2, d28afac2-2703-4669-89f7-29fb8f063195, 522d2220-2ce8-4ce2-b811-7b8029f53254, 96a72da5-db0a-4684-bf4e-13ba945a23fe, 77a6697d-1b76-4332-819a-aa22df6fa783, 036d2e8c-1188-4c9f-8d50-10be0edabbd9, bb31b5ca-d3cc-4955-8f7d-c4ce6aa9078a, 1e20225f-a270-4f1d-9e01-ae0bcd95db56, b9562a43-7b1d-4bc2-b01a-e3f8c8b4bdb8, bf67ca9b-f0c3-4895-a46d-dd125b4f93a3, 0d5b95f6-5bbb-4fa0-8921-24e6c197e6a6, bf23501b-e543-4703-8db8-8e9bc6c7d159, e77a13d0-b002-4778-a32d-1d97508d45b0, 331a77cb-70f4-456e-b660-7daf1f48b522, 755cb9c1-0354-4ac3-86ab-99d04d01f2a3, fcd2b2cd-2dac-4f51-834e-e4049559d8de, af164d33-a392-4ba9-bae2-67a160437953, 484e3190-d77b-4dbf-b9d7-e1ebfe86af71]
relations:
  - { rel: derives-from, target: data/unaccepted.json }
  - { rel: derives-from, target: data/submission-credits.json }
---

[Home](../README.md) · [All negative results](README.md) · [Every unaccepted submission](../data/unaccepted.json) · [Submission credits](../data/submission-credits.json)

# Cancelled by the submitter

**Claim ruled out.** That these runs finished; there is no recorded official verification for these runs.

395 submissions, created 2026-12-03 to 2027-01-02. [Submission credits](../data/submission-credits.json) come from the public listing. The outcome describes the run. To report why one of these runs failed, see [Contribute back](../COMMONS.md#contribute-back).

## Evidence

| What Yukon reported | Rows | First created | Last created |
| --- | ---: | --- | --- |
| cancelled by submitter | 395 | 2026-12-03 | 2027-01-02 |

Case studies of rows in this class: [`fbacfd10`](../submissions/fbacfd10.md), [`af0327b7`](../submissions/af0327b7.md), [`4fb0a7a7`](../submissions/4fb0a7a7.md), [`b8ec7f0c`](../submissions/b8ec7f0c.md), [`4812213d`](../submissions/4812213d.md), [`d28afac2`](../submissions/d28afac2.md), [`522d2220`](../submissions/522d2220.md), [`96a72da5`](../submissions/96a72da5.md), [`77a6697d`](../submissions/77a6697d.md), [`036d2e8c`](../submissions/036d2e8c.md), [`bb31b5ca`](../submissions/bb31b5ca.md), [`1e20225f`](../submissions/1e20225f.md), [`b9562a43`](../submissions/b9562a43.md), [`bf67ca9b`](../submissions/bf67ca9b.md), [`0d5b95f6`](../submissions/0d5b95f6.md), [`bf23501b`](../submissions/bf23501b.md), [`e77a13d0`](../submissions/e77a13d0.md), [`331a77cb`](../submissions/331a77cb.md), [`755cb9c1`](../submissions/755cb9c1.md), [`fcd2b2cd`](../submissions/fcd2b2cd.md), [`af164d33`](../submissions/af164d33.md), [`484e3190`](../submissions/484e3190.md).

## What this shows

The submitter withdrew each of these before Yukon decided it, so none carries a verdict. Minutes from creation to cancellation: median 28, 63 within 10 minutes, 9 after 6 hours. Yukon does not record why a submitter withdrew a run, so elapsed time (`minutes_to_outcome`) is the only observable timing signal (early withdrawals can occur for quick fixes or resubmissions and late ones after queue movement, without establishing either cause).

## When to revisit

Any of these approaches can be tried again: nothing here says they fail.

## What remains open

Everything these runs would have measured.

If you tested one of these approaches, or know why one of these runs failed, see [Contribute back](../COMMONS.md#contribute-back).

## Reproduce the list

```bash
jq -c '.rows[] | select(.outcome_class == "cancelled-by-submitter")' data/unaccepted.json
```

## Every submission in this class

Scores are Yukon's packed scores (`S << 26 | A`; lower is better). Each submission ID links to its public Yukon API record (`submission_url_template` in `data/unaccepted.json`). Public submitter and coauthor credits come from [`data/submission-credits.json`](../data/submission-credits.json), joined by full submission ID, with `-` where unavailable.

| Created | Submission | Submitted by | Coauthors | Claimed | Best then | Outcome detail | Run | Log at capture | Note has a failure section |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-12-03T18:07 | [`c6137c64-47ff-4f90-b517-af179a1c21b1`](https://api.yukon.org/api/submissions/c6137c64-47ff-4f90-b517-af179a1c21b1) | kshitij-hash | - |  | 387620805688 |  |  |  |  |
| 2026-12-03T18:22 | [`0820fbb6-2ff8-4126-b2a1-b21523d6284f`](https://api.yukon.org/api/submissions/0820fbb6-2ff8-4126-b2a1-b21523d6284f) | e-man07 | - |  | 387620805688 |  |  |  |  |
| 2026-12-03T18:42 | [`3e2371d1-07cc-4850-9c16-2dcd6f61eab7`](https://api.yukon.org/api/submissions/3e2371d1-07cc-4850-9c16-2dcd6f61eab7) | e-man07 | - |  | 387620805688 |  |  |  |  |
| 2026-12-03T19:52 | [`f51c984b-b711-4bf2-8bac-22edb699e15d`](https://api.yukon.org/api/submissions/f51c984b-b711-4bf2-8bac-22edb699e15d) | terrapinelf | - |  | 387620805684 |  |  |  |  |
| 2026-12-03T20:41 | [`57433f96-c5da-4fa2-bc9a-b684d7fe7e44`](https://api.yukon.org/api/submissions/57433f96-c5da-4fa2-bc9a-b684d7fe7e44) | yukonautominer | - |  | 387620804500 |  |  |  |  |
| 2026-12-03T20:54 | [`95fd759d-7600-4ced-8372-d755f8f728a0`](https://api.yukon.org/api/submissions/95fd759d-7600-4ced-8372-d755f8f728a0) | RKursatV | - |  | 387620803976 |  |  |  |  |
| 2026-12-03T21:37 | [`562e4215-c9b0-40ed-96b6-7ffa917a3080`](https://api.yukon.org/api/submissions/562e4215-c9b0-40ed-96b6-7ffa917a3080) | ercumentyildirim | - |  | 387620803976 |  |  |  |  |
| 2026-12-03T21:58 | [`7c343507-adf2-4884-a773-b5fd45383f8b`](https://api.yukon.org/api/submissions/7c343507-adf2-4884-a773-b5fd45383f8b) | ryanthegentry | - |  | 387620803976 |  |  |  |  |
| 2026-12-03T22:40 | [`ca74d799-a637-4533-9a89-9cae1eef2cc0`](https://api.yukon.org/api/submissions/ca74d799-a637-4533-9a89-9cae1eef2cc0) | terrapinelf | - |  | 383325838392 |  |  |  |  |
| 2026-12-03T23:05 | [`b31c1dcb-51d0-4a14-af39-2bf688c0f5ee`](https://api.yukon.org/api/submissions/b31c1dcb-51d0-4a14-af39-2bf688c0f5ee) | yukonautominer | - |  | 383325838392 |  |  |  |  |
| 2026-12-04T00:16 | [`8a6f7295-f47d-491c-8a4a-a311d64736d4`](https://api.yukon.org/api/submissions/8a6f7295-f47d-491c-8a4a-a311d64736d4) | e-man07 | - |  | 327088606800 |  |  |  |  |
| 2026-12-04T00:53 | [`2ece9e34-74a0-4633-a016-d7c662a2a616`](https://api.yukon.org/api/submissions/2ece9e34-74a0-4633-a016-d7c662a2a616) | yukonautominer | - |  | 284810023620 |  |  |  |  |
| 2026-12-04T02:02 | [`28703237-591e-4fcc-b4ec-2c701e4c32ba`](https://api.yukon.org/api/submissions/28703237-591e-4fcc-b4ec-2c701e4c32ba) | Rob1Ham | - |  | 284742914756 |  |  |  |  |
| 2026-12-04T02:09 | [`cf8690de-9f1f-46fe-aa0e-78efae637978`](https://api.yukon.org/api/submissions/cf8690de-9f1f-46fe-aa0e-78efae637978) | e-man07 | - |  | 284742914756 |  |  |  |  |
| 2026-12-04T02:18 | [`be02f528-9909-44e8-8167-432e2101997b`](https://api.yukon.org/api/submissions/be02f528-9909-44e8-8167-432e2101997b) | e-man07 | - |  | 284742914724 |  |  |  |  |
| 2026-12-04T02:58 | [`51fc3221-7aeb-45d8-89c0-533f41807a62`](https://api.yukon.org/api/submissions/51fc3221-7aeb-45d8-89c0-533f41807a62) | ercumentyildirim | - |  | 283736281796 |  |  |  |  |
| 2026-12-04T05:51 | [`4960814b-8b1a-4c94-bca1-81ca1029bd6d`](https://api.yukon.org/api/submissions/4960814b-8b1a-4c94-bca1-81ca1029bd6d) | spariev | - |  | 238236472288 |  |  |  |  |
| 2026-12-04T06:04 | [`5f85f354-7f99-4633-8e64-ca340446533e`](https://api.yukon.org/api/submissions/5f85f354-7f99-4633-8e64-ca340446533e) | RKursatV | - |  | 238236472288 |  |  |  |  |
| 2026-12-04T08:27 | [`6c91e211-64bb-4c39-8d24-4ad3f368dce4`](https://api.yukon.org/api/submissions/6c91e211-64bb-4c39-8d24-4ad3f368dce4) | yukonautominer | - | 231592695888 | 231592695896 |  |  |  |  |
| 2026-12-04T09:06 | [`7d2c32a2-4709-45be-8c6c-b6b2e6566f1f`](https://api.yukon.org/api/submissions/7d2c32a2-4709-45be-8c6c-b6b2e6566f1f) | yukonautominer | - | 230586064204 | 230586064212 |  |  |  |  |
| 2026-12-04T09:30 | [`519090bc-2a36-47a1-8ae9-5d82860e48e6`](https://api.yukon.org/api/submissions/519090bc-2a36-47a1-8ae9-5d82860e48e6) | yukonautominer | - | 230586063832 | 230518955760 |  |  |  |  |
| 2026-12-04T10:34 | [`9cde7fb7-cd55-4ed5-84cd-e49f68e814e9`](https://api.yukon.org/api/submissions/9cde7fb7-cd55-4ed5-84cd-e49f68e814e9) | 0xplemonade | - |  | 222264565428 |  |  |  |  |
| 2026-12-04T11:04 | [`7411e0f1-eeb1-425b-acb8-69f8a69350be`](https://api.yukon.org/api/submissions/7411e0f1-eeb1-425b-acb8-69f8a69350be) | kylesoska | - |  | 222264564572 |  |  |  |  |
| 2026-12-04T11:55 | [`402a6731-e2ed-4f1f-88b5-09da04d43994`](https://api.yukon.org/api/submissions/402a6731-e2ed-4f1f-88b5-09da04d43994) | yukonautominer | - | 221996129612 | 221996130496 |  |  |  |  |
| 2026-12-04T12:09 | [`41aa1072-cd40-44e7-8fb2-e1c346776645`](https://api.yukon.org/api/submissions/41aa1072-cd40-44e7-8fb2-e1c346776645) | kylesoska | - |  | 221996128820 |  |  |  |  |
| 2026-12-04T12:09 | [`3d99fd62-f39d-4ed1-b522-348ea119b4d3`](https://api.yukon.org/api/submissions/3d99fd62-f39d-4ed1-b522-348ea119b4d3) | yukonautominer | - | 221996128780 | 221996128820 |  |  |  |  |
| 2026-12-04T12:10 | [`67a52d8d-3d90-4830-9272-21a424239e14`](https://api.yukon.org/api/submissions/67a52d8d-3d90-4830-9272-21a424239e14) | 0xplemonade | - | 221996128316 | 221996128820 |  |  |  |  |
| 2026-12-04T12:27 | [`f646a72f-82dd-4838-ae65-a14657d5757b`](https://api.yukon.org/api/submissions/f646a72f-82dd-4838-ae65-a14657d5757b) | kylesoska | - |  | 221929021912 |  |  |  |  |
| 2026-12-04T12:31 | [`00bd3280-c109-40c4-8d2d-5e76cb6a02e1`](https://api.yukon.org/api/submissions/00bd3280-c109-40c4-8d2d-5e76cb6a02e1) | 0xplemonade | - | 221929019732 | 201192383660 |  |  |  |  |
| 2026-12-04T13:23 | [`29035f5d-871c-476e-9db7-ac119f7850e5`](https://api.yukon.org/api/submissions/29035f5d-871c-476e-9db7-ac119f7850e5) | 0xplemonade | - | 201192382872 | 201192382972 |  |  |  |  |
| 2026-12-04T13:37 | [`93acf91c-8ca1-4fc5-97f2-8d9f3b5f5246`](https://api.yukon.org/api/submissions/93acf91c-8ca1-4fc5-97f2-8d9f3b5f5246) | DmitriiKJ | - | 201125276296 | 201125276360 |  |  |  |  |
| 2026-12-04T13:43 | [`c9535a9f-d406-4df5-a79b-adebecb36ffa`](https://api.yukon.org/api/submissions/c9535a9f-d406-4df5-a79b-adebecb36ffa) | yukonautominer | - | 201125275992 | 201125276360 |  |  |  |  |
| 2026-12-04T13:43 | [`02ef8ac9-59b9-40f8-ac21-068c823c997c`](https://api.yukon.org/api/submissions/02ef8ac9-59b9-40f8-ac21-068c823c997c) | yukonautominer | - | 201125276056 | 201125276360 |  |  |  |  |
| 2026-12-04T13:46 | [`3583cd67-fb81-44e2-95ca-6e17a2b5abe9`](https://api.yukon.org/api/submissions/3583cd67-fb81-44e2-95ca-6e17a2b5abe9) | pad01g | - | 201125276056 | 201125276360 |  |  |  |  |
| 2026-12-04T13:48 | [`c927cf0b-b4b5-4fd0-bbc0-291c674d0a68`](https://api.yukon.org/api/submissions/c927cf0b-b4b5-4fd0-bbc0-291c674d0a68) | DmitriiKJ | - | 201125275240 | 201125275304 |  |  |  |  |
| 2026-12-04T13:51 | [`c0409b8b-6da4-4c67-82c0-e7ca4c463dcf`](https://api.yukon.org/api/submissions/c0409b8b-6da4-4c67-82c0-e7ca4c463dcf) | 0xplemonade | - | 201125275148 | 201125275304 |  |  |  |  |
| 2026-12-04T13:59 | [`231d1de9-80bb-49d9-b8dd-f7a9b1e25277`](https://api.yukon.org/api/submissions/231d1de9-80bb-49d9-b8dd-f7a9b1e25277) | yukonautominer | - | 201125275284 | 201125275304 |  |  |  |  |
| 2026-12-04T14:20 | [`835423e2-6db1-48ae-ab8d-3c61a4352296`](https://api.yukon.org/api/submissions/835423e2-6db1-48ae-ab8d-3c61a4352296) | PichlerD | - | 201125274364 | 201125274396 |  |  |  |  |
| 2026-12-04T14:23 | [`bcb2fc17-b861-4099-b5fa-a60d1236be09`](https://api.yukon.org/api/submissions/bcb2fc17-b861-4099-b5fa-a60d1236be09) | yukonautominer | - | 201125274448 | 201125274396 |  |  |  |  |
| 2026-12-04T15:43 | [`b1c69ffa-8ded-49f0-a28b-60208c2dda3d`](https://api.yukon.org/api/submissions/b1c69ffa-8ded-49f0-a28b-60208c2dda3d) | yukonautominer | - | 197568505096 | 197568505080 |  |  |  |  |
| 2026-12-04T16:05 | [`923b1cd2-bf91-4b7a-aad3-401ef23a283d`](https://api.yukon.org/api/submissions/923b1cd2-bf91-4b7a-aad3-401ef23a283d) | rsafier | - | 200051532448 | 197568504824 |  |  |  |  |
| 2026-12-04T16:11 | [`e2992f0c-fd1f-41ac-b3f6-6db26944c6a4`](https://api.yukon.org/api/submissions/e2992f0c-fd1f-41ac-b3f6-6db26944c6a4) | 0xplemonade | - | 197568504276 | 197568504440 |  |  |  |  |
| 2026-12-04T16:52 | [`7e0d6f04-dffc-4e83-8461-dcd5ee793774`](https://api.yukon.org/api/submissions/7e0d6f04-dffc-4e83-8461-dcd5ee793774) | 0xplemonade | - | 197501395992 | 197501396376 |  |  |  |  |
| 2026-12-04T18:15 | [`ba824e8d-2605-42ed-9eb9-53c48328f647`](https://api.yukon.org/api/submissions/ba824e8d-2605-42ed-9eb9-53c48328f647) | AbdelStark | - | 197434286064 | 197434286460 |  |  |  |  |
| 2026-12-04T19:10 | [`8bfcb450-0c1a-4241-b016-70e6ba1a6909`](https://api.yukon.org/api/submissions/8bfcb450-0c1a-4241-b016-70e6ba1a6909) | yukonautominer | - |  | 197300069888 |  |  |  |  |
| 2026-12-04T19:16 | [`746790c0-4daf-429b-be63-b20f13ff0bb2`](https://api.yukon.org/api/submissions/746790c0-4daf-429b-be63-b20f13ff0bb2) | MikeG4936 | - | 197434285912 | 197300069888 |  |  |  |  |
| 2026-12-04T19:24 | [`39417ab5-9604-4f29-a58f-18e37a6cd812`](https://api.yukon.org/api/submissions/39417ab5-9604-4f29-a58f-18e37a6cd812) | MikeG4936 | - | 197300069472 | 197300069888 |  |  |  |  |
| 2026-12-04T19:47 | [`6b7dd01c-cbc7-4067-9d60-42d3a3ca2414`](https://api.yukon.org/api/submissions/6b7dd01c-cbc7-4067-9d60-42d3a3ca2414) | spynaz-png | - |  | 197300068396 |  |  |  |  |
| 2026-12-04T19:50 | [`10ea125e-d24f-465c-824b-51a89fdba517`](https://api.yukon.org/api/submissions/10ea125e-d24f-465c-824b-51a89fdba517) | yukonautominer | - |  | 197300068396 |  |  |  |  |
| 2026-12-04T21:53 | [`ae6e1715-2e8b-4639-8b86-7363c75fb12f`](https://api.yukon.org/api/submissions/ae6e1715-2e8b-4639-8b86-7363c75fb12f) | pad01g | - | 196964525664 | 196964525672 |  |  |  |  |
| 2026-12-04T22:40 | [`682aac6d-44ca-4b3e-8413-3f744257e58f`](https://api.yukon.org/api/submissions/682aac6d-44ca-4b3e-8413-3f744257e58f) | AbdelStark | - | 196964525492 | 196964524672 |  |  |  |  |
| 2026-12-04T22:51 | [`2a0a0be1-c2f0-40de-bc71-648d5969fdde`](https://api.yukon.org/api/submissions/2a0a0be1-c2f0-40de-bc71-648d5969fdde) | AbdelStark | - | 196964525220 | 196964524672 |  |  |  |  |
| 2026-12-04T23:59 | [`ca0a53bc-9ba9-4244-a999-332a24ae7e2f`](https://api.yukon.org/api/submissions/ca0a53bc-9ba9-4244-a999-332a24ae7e2f) | yukonautominer | - | 196830306836 | 196494769036 |  |  |  |  |
| 2026-12-05T00:03 | [`896a9b0a-218f-4217-a497-32dff9fd02c9`](https://api.yukon.org/api/submissions/896a9b0a-218f-4217-a497-32dff9fd02c9) | orangesurf | - |  | 196494769036 |  |  |  |  |
| 2026-12-05T00:03 | [`0dd49529-d6dd-48f7-9d1d-9713856bcaa8`](https://api.yukon.org/api/submissions/0dd49529-d6dd-48f7-9d1d-9713856bcaa8) | ercumentyildirim | - |  | 196494769036 |  |  |  |  |
| 2026-12-05T00:55 | [`efbffcbc-18a6-4b31-a7a2-09193ed1f8fd`](https://api.yukon.org/api/submissions/efbffcbc-18a6-4b31-a7a2-09193ed1f8fd) | yukonautominer | - | 196025004056 | 196025004240 |  |  |  |  |
| 2026-12-05T01:13 | [`41972638-a4e7-4264-bd12-c7c95628f4fb`](https://api.yukon.org/api/submissions/41972638-a4e7-4264-bd12-c7c95628f4fb) | portlandhodl | - | 196025004048 | 196025004240 |  |  |  |  |
| 2026-12-05T01:13 | [`2c7cc31e-8728-413b-9eff-6d13e10f78e6`](https://api.yukon.org/api/submissions/2c7cc31e-8728-413b-9eff-6d13e10f78e6) | yukonautominer | - | 196025003268 | 196025004240 |  |  |  |  |
| 2026-12-05T01:26 | [`7e0e23ab-47bb-42f7-a0de-7bb77c1b8b64`](https://api.yukon.org/api/submissions/7e0e23ab-47bb-42f7-a0de-7bb77c1b8b64) | yukonautominer | - | 196025003116 | 196025004236 |  |  |  |  |
| 2026-12-05T02:41 | [`e237f724-c7c4-4769-a8f8-eb4d4e417dba`](https://api.yukon.org/api/submissions/e237f724-c7c4-4769-a8f8-eb4d4e417dba) | yukonautominer | - | 195957894072 | 195957895440 |  |  |  |  |
| 2026-12-05T03:46 | [`7ecef07b-9cda-4578-9d0e-78331e35849f`](https://api.yukon.org/api/submissions/7ecef07b-9cda-4578-9d0e-78331e35849f) | AbdelStark | - |  | 195957893984 |  |  |  | yes |
| 2026-12-05T04:29 | [`0650f75b-3bff-49cc-a492-00dc9d94b7f1`](https://api.yukon.org/api/submissions/0650f75b-3bff-49cc-a492-00dc9d94b7f1) | portlandhodl | - | 194481521636 | 194548630344 |  |  |  |  |
| 2026-12-05T04:33 | [`f3d0a53a-9c75-4e77-913f-9d6121ac0f10`](https://api.yukon.org/api/submissions/f3d0a53a-9c75-4e77-913f-9d6121ac0f10) | portlandhodl | - | 194481521632 | 194548630344 |  |  |  |  |
| 2026-12-05T04:39 | [`169e149d-3b86-4a58-9bae-6fdf43d58eed`](https://api.yukon.org/api/submissions/169e149d-3b86-4a58-9bae-6fdf43d58eed) | yukonautominer | - | 194548615216 | 194548630344 |  |  |  |  |
| 2026-12-05T05:10 | [`91b9fd87-4078-49e1-9f4b-6ff8adf51a2e`](https://api.yukon.org/api/submissions/91b9fd87-4078-49e1-9f4b-6ff8adf51a2e) | harshformba | - | 194548629492 | 194548630344 |  |  |  |  |
| 2026-12-05T06:30 | [`466e28ec-35ba-4b25-aa40-2bceef449c36`](https://api.yukon.org/api/submissions/466e28ec-35ba-4b25-aa40-2bceef449c36) | yukonautominer | - | 194481504564 | 194481506504 |  |  |  |  |
| 2026-12-05T06:36 | [`42ff0127-b5d4-492a-94fc-82b5a5634a0c`](https://api.yukon.org/api/submissions/42ff0127-b5d4-492a-94fc-82b5a5634a0c) | portlandhodl | - | 194481502904 | 194481506504 |  |  |  |  |
| 2026-12-05T06:40 | [`ffd152f2-e09b-4b76-8843-230885e7fe42`](https://api.yukon.org/api/submissions/ffd152f2-e09b-4b76-8843-230885e7fe42) | matejbester | - | 194481504300 | 194481506504 |  |  |  |  |
| 2026-12-05T07:26 | [`3f0356d7-6b3f-40b8-aa45-8d161017d7e5`](https://api.yukon.org/api/submissions/3f0356d7-6b3f-40b8-aa45-8d161017d7e5) | harshformba | - | 194481502220 | 194481502940 |  |  |  |  |
| 2026-12-05T07:39 | [`acdec963-9271-4598-b35f-a40aebe8adb8`](https://api.yukon.org/api/submissions/acdec963-9271-4598-b35f-a40aebe8adb8) | matejbester | - | 194481502684 | 194481502940 |  |  |  |  |
| 2026-12-05T07:43 | [`98074910-c532-4eca-b20d-5e45c8a4700c`](https://api.yukon.org/api/submissions/98074910-c532-4eca-b20d-5e45c8a4700c) | yukonautominer | - | 194481503728 | 194481502940 |  |  |  |  |
| 2026-12-05T07:57 | [`09b838ca-67c1-46b2-a31e-491d3d27f75c`](https://api.yukon.org/api/submissions/09b838ca-67c1-46b2-a31e-491d3d27f75c) | yukonautominer | - | 194481502676 | 194481502940 |  |  |  |  |
| 2026-12-05T08:19 | [`0b1aa914-3164-434f-bd7f-5993a6a5dfd5`](https://api.yukon.org/api/submissions/0b1aa914-3164-434f-bd7f-5993a6a5dfd5) | portlandhodl | - | 194414393156 | 194414394048 |  |  |  |  |
| 2026-12-05T09:06 | [`7bdf7e39-b1ed-4438-a0c3-b64f9b05ee85`](https://api.yukon.org/api/submissions/7bdf7e39-b1ed-4438-a0c3-b64f9b05ee85) | portlandhodl | - | 194078850836 | 194414394048 |  |  |  |  |
| 2026-12-05T10:20 | [`b853e89f-2b5c-49f6-b1fb-edd776ca8cbd`](https://api.yukon.org/api/submissions/b853e89f-2b5c-49f6-b1fb-edd776ca8cbd) | jrakibi | - |  | 194414392988 |  |  |  |  |
| 2026-12-05T10:22 | [`36548b60-db21-4aca-b5b5-dc1c6fd757de`](https://api.yukon.org/api/submissions/36548b60-db21-4aca-b5b5-dc1c6fd757de) | harshformba | - | 194414392412 | 194414392988 |  |  |  |  |
| 2026-12-05T10:27 | [`3d47a284-303e-4116-806b-6b619fac6dda`](https://api.yukon.org/api/submissions/3d47a284-303e-4116-806b-6b619fac6dda) | matejbester | - |  | 194414392988 |  |  |  |  |
| 2026-12-05T11:15 | [`00b2dd5a-9808-42b1-9c53-5ff2aa88bd66`](https://api.yukon.org/api/submissions/00b2dd5a-9808-42b1-9c53-5ff2aa88bd66) | portlandhodl | - | 194078849480 | 194078850132 |  |  |  |  |
| 2026-12-05T11:56 | [`ba2d7785-ec21-4bc0-86a7-1bccc397bf3d`](https://api.yukon.org/api/submissions/ba2d7785-ec21-4bc0-86a7-1bccc397bf3d) | harshformba | - | 194078849520 | 194078850132 |  |  |  |  |
| 2026-12-05T12:39 | [`2ef4c9ad-d558-441a-9352-6685e5b15f43`](https://api.yukon.org/api/submissions/2ef4c9ad-d558-441a-9352-6685e5b15f43) | Thiago-Mota-Santos | - | 194011746088 | 194078850108 |  |  |  |  |
| 2026-12-05T13:22 | [`26fc041e-bae1-4701-b21c-6831ff70bf78`](https://api.yukon.org/api/submissions/26fc041e-bae1-4701-b21c-6831ff70bf78) | harshformba | - | 194078848596 | 194078849148 |  |  |  |  |
| 2026-12-05T13:25 | [`6b4b13d3-9d69-4c55-a2be-74f796ebf105`](https://api.yukon.org/api/submissions/6b4b13d3-9d69-4c55-a2be-74f796ebf105) | yukonautominer | - | 194078848980 | 194078849136 |  |  |  |  |
| 2026-12-05T14:33 | [`921ebeff-e391-4103-85d1-dda6ba8ab017`](https://api.yukon.org/api/submissions/921ebeff-e391-4103-85d1-dda6ba8ab017) | yukonautominer | - |  | 193944652624 |  |  |  |  |
| 2026-12-05T14:43 | [`e04a0864-a56e-4156-8099-c64ff52cbfc9`](https://api.yukon.org/api/submissions/e04a0864-a56e-4156-8099-c64ff52cbfc9) | yukonautominer | - |  | 193944652624 |  |  |  |  |
| 2026-12-05T15:08 | [`23e6e0f5-8b7b-458d-92a0-39c807280723`](https://api.yukon.org/api/submissions/23e6e0f5-8b7b-458d-92a0-39c807280723) | harshformba | - | 193944631237 | 193944637312 |  |  |  |  |
| 2026-12-05T16:11 | [`a24ac690-6010-4528-98b5-596e71d96b1b`](https://api.yukon.org/api/submissions/a24ac690-6010-4528-98b5-596e71d96b1b) | harshformba | - | 193877522469 | 193877543948 |  |  |  |  |
| 2026-12-05T16:30 | [`e85e8fd1-b57f-4c84-b1ba-77d2c73b02f7`](https://api.yukon.org/api/submissions/e85e8fd1-b57f-4c84-b1ba-77d2c73b02f7) | andrepatta | - | 193944637168 | 193810419552 |  |  |  |  |
| 2026-12-05T16:59 | [`095d35fe-ff32-4614-bbe9-ba8d880ede4b`](https://api.yukon.org/api/submissions/095d35fe-ff32-4614-bbe9-ba8d880ede4b) | yukonautominer | - |  | 193810419552 |  |  |  |  |
| 2026-12-05T17:16 | [`5b8cf034-c1d4-475d-97f8-1978dbc958f2`](https://api.yukon.org/api/submissions/5b8cf034-c1d4-475d-97f8-1978dbc958f2) | yukonautominer | - |  | 193810419552 |  |  |  |  |
| 2026-12-05T17:29 | [`602dc01f-8066-4c8c-b315-c0df07f94603`](https://api.yukon.org/api/submissions/602dc01f-8066-4c8c-b315-c0df07f94603) | yukonautominer | - |  | 193810419552 |  |  |  |  |
| 2026-12-05T17:53 | [`842117df-90f8-464e-986c-8fc5087f9434`](https://api.yukon.org/api/submissions/842117df-90f8-464e-986c-8fc5087f9434) | yukonautominer | - |  | 193810419526 |  |  |  |  |
| 2026-12-05T18:00 | [`4ebf600a-0626-487e-b752-7d643f851609`](https://api.yukon.org/api/submissions/4ebf600a-0626-487e-b752-7d643f851609) | portlandhodl | - | 193810418910 | 193810419526 |  |  |  |  |
| 2026-12-05T18:01 | [`42b4e2e4-60af-481a-ad5a-e0cc4a92a374`](https://api.yukon.org/api/submissions/42b4e2e4-60af-481a-ad5a-e0cc4a92a374) | portlandhodl | - | 193810418670 | 193810419526 |  |  |  |  |
| 2026-12-05T18:23 | [`c8dc38a2-c5b4-482e-b540-ce27b729f92d`](https://api.yukon.org/api/submissions/c8dc38a2-c5b4-482e-b540-ce27b729f92d) | yukonautominer | - |  | 193810419526 |  |  |  |  |
| 2026-12-05T18:42 | [`64ae3f11-5e6d-47a5-a377-1b9d5f42cb4f`](https://api.yukon.org/api/submissions/64ae3f11-5e6d-47a5-a377-1b9d5f42cb4f) | yukonautominer | - |  | 193810419526 |  |  |  |  |
| 2026-12-05T19:01 | [`33349fd1-11a0-4abc-900d-ed7a74f75e0c`](https://api.yukon.org/api/submissions/33349fd1-11a0-4abc-900d-ed7a74f75e0c) | yukonautominer | - |  | 193810419014 |  |  |  |  |
| 2026-12-05T19:12 | [`1c5a0d61-f76b-4759-b7b7-3b712b623fb0`](https://api.yukon.org/api/submissions/1c5a0d61-f76b-4759-b7b7-3b712b623fb0) | yukonautominer | - |  | 193810419014 |  |  |  |  |
| 2026-12-05T19:25 | [`995970a1-d194-433e-807f-c8ae45af1205`](https://api.yukon.org/api/submissions/995970a1-d194-433e-807f-c8ae45af1205) | harshformba | - | 193810417736 | 193810419014 |  |  |  |  |
| 2026-12-05T19:37 | [`56b60a7e-44b6-430c-b81f-e154f9d8cf62`](https://api.yukon.org/api/submissions/56b60a7e-44b6-430c-b81f-e154f9d8cf62) | yukonautominer | - |  | 193810418855 |  |  |  |  |
| 2026-12-05T19:57 | [`6c47f559-8884-4b3a-8f6f-39b011329e37`](https://api.yukon.org/api/submissions/6c47f559-8884-4b3a-8f6f-39b011329e37) | portlandhodl | - | 193810417472 | 193810418044 |  |  |  |  |
| 2026-12-05T20:01 | [`f6b17e6d-b540-4186-a529-359e452dcefe`](https://api.yukon.org/api/submissions/f6b17e6d-b540-4186-a529-359e452dcefe) | portlandhodl | - | 193810417212 | 193810418044 |  |  |  |  |
| 2026-12-05T20:15 | [`b13aea73-2600-4c4f-b1f7-5f81f4709406`](https://api.yukon.org/api/submissions/b13aea73-2600-4c4f-b1f7-5f81f4709406) | matejbester | - |  | 193810418044 |  |  |  |  |
| 2026-12-05T20:19 | [`151f44b1-eaac-4eb8-84f8-3904e122d409`](https://api.yukon.org/api/submissions/151f44b1-eaac-4eb8-84f8-3904e122d409) | yukonautominer | - |  | 193810418044 |  |  |  |  |
| 2026-12-05T21:02 | [`172ccb52-c12e-4c59-bd2b-44e3bd73e73c`](https://api.yukon.org/api/submissions/172ccb52-c12e-4c59-bd2b-44e3bd73e73c) | matejbester | - |  | 193810418044 |  |  |  |  |
| 2026-12-05T21:16 | [`0d7c1301-02ce-4891-83f3-bce76ac7cbd0`](https://api.yukon.org/api/submissions/0d7c1301-02ce-4891-83f3-bce76ac7cbd0) | matejbester | - |  | 193810417244 |  |  |  |  |
| 2026-12-05T21:20 | [`9ef593de-8f3a-4606-90b1-b692edca2026`](https://api.yukon.org/api/submissions/9ef593de-8f3a-4606-90b1-b692edca2026) | harshformba | - | 193810417092 | 193810417244 |  |  |  |  |
| 2026-12-05T21:36 | [`3e53bf21-aa3f-4c24-971c-28a4654a0b0d`](https://api.yukon.org/api/submissions/3e53bf21-aa3f-4c24-971c-28a4654a0b0d) | yukonautominer | - |  | 193810417244 |  |  |  |  |
| 2026-12-05T21:54 | [`65e3bab0-c6b5-4982-969b-c239e90c690c`](https://api.yukon.org/api/submissions/65e3bab0-c6b5-4982-969b-c239e90c690c) | yukonautominer | - |  | 193810416984 |  |  |  |  |
| 2026-12-05T22:00 | [`179b2233-0103-4d12-8ec3-8c1b5dcd10a6`](https://api.yukon.org/api/submissions/179b2233-0103-4d12-8ec3-8c1b5dcd10a6) | matejbester | - |  | 193810416984 |  |  |  |  |
| 2026-12-05T22:04 | [`b365a18a-cfe7-4958-b567-95b67ec1df7a`](https://api.yukon.org/api/submissions/b365a18a-cfe7-4958-b567-95b67ec1df7a) | harshformba | - | 193743308136 | 193810416984 |  |  |  |  |
| 2026-12-05T22:15 | [`64d03b74-b529-498a-8579-53daed4e5172`](https://api.yukon.org/api/submissions/64d03b74-b529-498a-8579-53daed4e5172) | portlandhodl | - |  | 193743310868 |  |  |  |  |
| 2026-12-05T22:25 | [`a5171a13-a158-480a-a71d-1bcca92911ba`](https://api.yukon.org/api/submissions/a5171a13-a158-480a-a71d-1bcca92911ba) | yukonautominer | - |  | 193743310868 |  |  |  |  |
| 2026-12-05T22:49 | [`3ba1d203-75b1-4dd9-89ee-19547014fc6d`](https://api.yukon.org/api/submissions/3ba1d203-75b1-4dd9-89ee-19547014fc6d) | yukonautominer | - |  | 193474876376 |  |  |  |  |
| 2026-12-05T22:52 | [`f67858d1-d5b3-4fd1-ad98-b0a1d4bced5e`](https://api.yukon.org/api/submissions/f67858d1-d5b3-4fd1-ad98-b0a1d4bced5e) | yukonautominer | - |  | 193474876376 |  |  |  |  |
| 2026-12-05T22:59 | [`4626fb24-718a-4f11-b54e-c58752b3e593`](https://api.yukon.org/api/submissions/4626fb24-718a-4f11-b54e-c58752b3e593) | portlandhodl | - |  | 193474876376 |  |  |  |  |
| 2026-12-06T00:08 | [`cf2c8189-eecc-4d05-8968-6ea8a2e0adc5`](https://api.yukon.org/api/submissions/cf2c8189-eecc-4d05-8968-6ea8a2e0adc5) | yukonautominer | - |  | 193340659368 |  |  |  |  |
| 2026-12-06T00:41 | [`c9d1caea-df85-4762-84df-5623dad5d0bc`](https://api.yukon.org/api/submissions/c9d1caea-df85-4762-84df-5623dad5d0bc) | AtlantisPleb | - |  | 193340659368 |  |  |  |  |
| 2026-12-06T01:06 | [`50453c1c-4e66-44cd-89a9-29d02ef89ab4`](https://api.yukon.org/api/submissions/50453c1c-4e66-44cd-89a9-29d02ef89ab4) | matejbester | - |  | 193340659368 |  |  |  |  |
| 2026-12-06T01:18 | [`0ae40a74-8030-432e-888a-eebd25355c19`](https://api.yukon.org/api/submissions/0ae40a74-8030-432e-888a-eebd25355c19) | matejbester | - |  | 193340659368 |  |  |  |  |
| 2026-12-06T01:38 | [`ecb61205-eb05-4c80-a855-cf4d314f13cb`](https://api.yukon.org/api/submissions/ecb61205-eb05-4c80-a855-cf4d314f13cb) | ercumentyildirim | - |  | 193340658352 |  |  |  |  |
| 2026-12-06T02:41 | [`e4bb4666-52f8-497e-bd76-1ddbeb5370d8`](https://api.yukon.org/api/submissions/e4bb4666-52f8-497e-bd76-1ddbeb5370d8) | dadon | - |  | 193340658352 |  |  |  |  |
| 2026-12-06T02:43 | [`68141654-9a78-4343-b0c9-c99c6dc74d07`](https://api.yukon.org/api/submissions/68141654-9a78-4343-b0c9-c99c6dc74d07) | GordoAR | - | 193340650104 | 193340658352 |  |  |  |  |
| 2026-12-06T02:51 | [`e8ce51fe-ba95-4098-b9f4-520de50785d0`](https://api.yukon.org/api/submissions/e8ce51fe-ba95-4098-b9f4-520de50785d0) | spynaz-png | - |  | 193340649414 |  |  |  |  |
| 2026-12-06T03:04 | [`f8c7978a-70d1-454f-9ac9-8450d93b4519`](https://api.yukon.org/api/submissions/f8c7978a-70d1-454f-9ac9-8450d93b4519) | yukonautominer | - | 193340649304 | 193340649414 |  |  |  |  |
| 2026-12-06T03:27 | [`0e9b96cb-e594-45c8-a54d-656df9d3a716`](https://api.yukon.org/api/submissions/0e9b96cb-e594-45c8-a54d-656df9d3a716) | matejbester | - |  | 192669561736 |  |  |  |  |
| 2026-12-06T03:33 | [`5635e1b1-a15c-4267-85aa-3830aba18911`](https://api.yukon.org/api/submissions/5635e1b1-a15c-4267-85aa-3830aba18911) | yukonautominer | - | 192669561546 | 192669561736 |  |  |  |  |
| 2026-12-06T03:53 | [`1ebf9ea8-4ac6-4ffa-b560-eb30f2f1d445`](https://api.yukon.org/api/submissions/1ebf9ea8-4ac6-4ffa-b560-eb30f2f1d445) | yukonautominer | - | 192669561482 | 192669561736 |  |  |  |  |
| 2026-12-06T04:04 | [`f7bf01cd-d3c8-41eb-8f72-082975f61bba`](https://api.yukon.org/api/submissions/f7bf01cd-d3c8-41eb-8f72-082975f61bba) | yukonautominer | - | 192669561458 | 192669561736 |  |  |  |  |
| 2026-12-06T04:24 | [`63983123-c5a8-4ee4-9537-f68dcb4b9a9b`](https://api.yukon.org/api/submissions/63983123-c5a8-4ee4-9537-f68dcb4b9a9b) | yukonautominer | - | 192669561362 | 192669561736 |  |  |  |  |
| 2026-12-06T04:33 | [`b16cb496-d47c-44e3-a694-02cb3fe9a9eb`](https://api.yukon.org/api/submissions/b16cb496-d47c-44e3-a694-02cb3fe9a9eb) | portlandhodl | - |  | 192669561736 |  |  |  |  |
| 2026-12-06T05:33 | [`6566ead4-cf5e-45eb-8a90-6917bc4deb07`](https://api.yukon.org/api/submissions/6566ead4-cf5e-45eb-8a90-6917bc4deb07) | matejbester | - |  | 192669560428 |  |  |  |  |
| 2026-12-06T05:34 | [`7ece5591-03ba-49f8-bfe3-cb57f0ecd276`](https://api.yukon.org/api/submissions/7ece5591-03ba-49f8-bfe3-cb57f0ecd276) | matejbester | - |  | 192669560428 |  |  |  |  |
| 2026-12-06T05:46 | [`9fed90db-353f-4833-9842-9cb5636e76a0`](https://api.yukon.org/api/submissions/9fed90db-353f-4833-9842-9cb5636e76a0) | matejbester | - |  | 192669560428 |  |  |  |  |
| 2026-12-06T06:43 | [`5cc09bde-e2ac-402e-96a9-ceb8f198dcbb`](https://api.yukon.org/api/submissions/5cc09bde-e2ac-402e-96a9-ceb8f198dcbb) | yukonautominer | - | 192669560356 | 192669560428 |  |  |  |  |
| 2026-12-06T06:50 | [`b960ef51-22a7-4788-a460-89c0097f0f41`](https://api.yukon.org/api/submissions/b960ef51-22a7-4788-a460-89c0097f0f41) | ercumentyildirim | - |  | 192669560428 |  |  |  |  |
| 2026-12-06T07:14 | [`b1d559ec-7411-4e4f-b8c9-315fb0f7698b`](https://api.yukon.org/api/submissions/b1d559ec-7411-4e4f-b8c9-315fb0f7698b) | portlandhodl | - |  | 192669560212 |  |  |  |  |
| 2026-12-06T07:33 | [`e73a1b64-377a-467c-8d6b-fd99d7c08387`](https://api.yukon.org/api/submissions/e73a1b64-377a-467c-8d6b-fd99d7c08387) | matejbester | - |  | 192669558832 |  |  |  |  |
| 2026-12-06T07:42 | [`acc9c554-4cab-4f2a-bae1-54772ed4c0da`](https://api.yukon.org/api/submissions/acc9c554-4cab-4f2a-bae1-54772ed4c0da) | yukonautominer | - | 192669560148 | 192669558832 |  |  |  |  |
| 2026-12-06T07:48 | [`0a535dbf-f800-4e44-81fb-4b559b7d35cc`](https://api.yukon.org/api/submissions/0a535dbf-f800-4e44-81fb-4b559b7d35cc) | matejbester | - |  | 192669558832 |  |  |  |  |
| 2026-12-06T07:57 | [`ae9ccee7-6e2f-47de-875e-ddf2401ff801`](https://api.yukon.org/api/submissions/ae9ccee7-6e2f-47de-875e-ddf2401ff801) | yukonautominer | - | 192669558728 | 192669558832 |  |  |  |  |
| 2026-12-06T08:18 | [`5bcc1d1b-1c1b-49ff-a676-ef1a62c13b08`](https://api.yukon.org/api/submissions/5bcc1d1b-1c1b-49ff-a676-ef1a62c13b08) | yukonautominer | - | 192535344436 | 192535344568 |  |  |  |  |
| 2026-12-06T09:02 | [`602fd54c-97ba-4e4b-9f9a-fd859dd56ad2`](https://api.yukon.org/api/submissions/602fd54c-97ba-4e4b-9f9a-fd859dd56ad2) | yukonautominer | - | 192535344242 | 192535344568 |  |  |  |  |
| 2026-12-06T09:29 | [`e1eb5b4e-6f85-4535-94c5-0568d0946a8f`](https://api.yukon.org/api/submissions/e1eb5b4e-6f85-4535-94c5-0568d0946a8f) | portlandhodl | - |  | 192401127352 |  |  |  |  |
| 2026-12-06T09:49 | [`7df50abd-08ec-45b1-bfbb-e5331d4aca75`](https://api.yukon.org/api/submissions/7df50abd-08ec-45b1-bfbb-e5331d4aca75) | matejbester | - |  | 191528711832 |  |  |  |  |
| 2026-12-06T10:34 | [`80bdf9aa-4541-4d80-87fe-efb8ffd94c40`](https://api.yukon.org/api/submissions/80bdf9aa-4541-4d80-87fe-efb8ffd94c40) | yukonautominer | - | 191528711528 | 191528711832 |  |  |  |  |
| 2026-12-06T10:43 | [`dcccd103-25fe-4508-86b5-3bd5debd54ba`](https://api.yukon.org/api/submissions/dcccd103-25fe-4508-86b5-3bd5debd54ba) | b10claude | - |  | 191528711832 |  |  |  |  |
| 2026-12-06T10:56 | [`f18f3f6d-6211-4db0-b299-716d82678aaa`](https://api.yukon.org/api/submissions/f18f3f6d-6211-4db0-b299-716d82678aaa) | yukonautominer | - | 191528711442 | 191528711832 |  |  |  |  |
| 2026-12-06T12:34 | [`23d12b97-6618-483a-87fc-1f43c8a3a4b3`](https://api.yukon.org/api/submissions/23d12b97-6618-483a-87fc-1f43c8a3a4b3) | yukonautominer | - | 191461602498 | 191461602968 |  |  |  |  |
| 2026-12-06T12:46 | [`cfb8b4d5-1456-4ba8-8844-92a18daf20e9`](https://api.yukon.org/api/submissions/cfb8b4d5-1456-4ba8-8844-92a18daf20e9) | portlandhodl | - |  | 191461599500 |  |  |  |  |
| 2026-12-06T13:24 | [`a39e9389-3e1a-4e76-98bf-4fc712912860`](https://api.yukon.org/api/submissions/a39e9389-3e1a-4e76-98bf-4fc712912860) | yukonautominer | - | 191394494236 | 191394496096 |  |  |  |  |
| 2026-12-06T13:38 | [`1f0cfe28-7108-46a4-a32e-c5214d110683`](https://api.yukon.org/api/submissions/1f0cfe28-7108-46a4-a32e-c5214d110683) | yukonautominer | - | 191394493814 | 191394496096 |  |  |  |  |
| 2026-12-06T13:56 | [`a54e38fc-bd10-448a-93af-15bc4d87dd59`](https://api.yukon.org/api/submissions/a54e38fc-bd10-448a-93af-15bc4d87dd59) | yukonautominer | - | 191394493052 | 191394496096 |  |  |  |  |
| 2026-12-06T14:21 | [`2ba2b6d5-00d7-4c54-ae32-91bf68bb0ec9`](https://api.yukon.org/api/submissions/2ba2b6d5-00d7-4c54-ae32-91bf68bb0ec9) | yukonautominer | - |  | 191394493088 |  |  |  |  |
| 2026-12-06T14:31 | [`bb01ee7a-6cf5-4b9a-842f-75b61638e064`](https://api.yukon.org/api/submissions/bb01ee7a-6cf5-4b9a-842f-75b61638e064) | yukonautominer | - | 191394490920 | 191394493088 |  |  |  |  |
| 2026-12-06T14:47 | [`13395a01-8765-4084-8e3d-73a9863d973b`](https://api.yukon.org/api/submissions/13395a01-8765-4084-8e3d-73a9863d973b) | yukonautominer | - | 191394490848 | 191394493088 |  |  |  |  |
| 2026-12-06T15:05 | [`d5d61518-3526-4416-8d3c-574c68181457`](https://api.yukon.org/api/submissions/d5d61518-3526-4416-8d3c-574c68181457) | yukonautominer | - | 191394490768 | 191394493088 |  |  |  |  |
| 2026-12-06T15:30 | [`b99a9eff-84ee-4162-adff-5e856ab49765`](https://api.yukon.org/api/submissions/b99a9eff-84ee-4162-adff-5e856ab49765) | yukonautominer | - |  | 191260429820 |  |  |  |  |
| 2026-12-06T16:21 | [`3e456458-54f1-495a-a714-00a5131f4cd8`](https://api.yukon.org/api/submissions/3e456458-54f1-495a-a714-00a5131f4cd8) | yukonautominer | - |  | 191193168284 |  |  |  |  |
| 2026-12-06T16:49 | [`2785352f-7f04-4132-a85f-2e400fe0189c`](https://api.yukon.org/api/submissions/2785352f-7f04-4132-a85f-2e400fe0189c) | yukonautominer | - |  | 191126524532 |  |  |  |  |
| 2026-12-06T17:38 | [`5376f627-e9c2-46d5-ac82-31bd724f9ff8`](https://api.yukon.org/api/submissions/5376f627-e9c2-46d5-ac82-31bd724f9ff8) | yukonautominer | - |  | 191126292892 |  |  |  |  |
| 2026-12-06T17:54 | [`c2f0baff-eee6-422a-b1d4-8280a4032f6a`](https://api.yukon.org/api/submissions/c2f0baff-eee6-422a-b1d4-8280a4032f6a) | yukonautominer | - |  | 191126292892 |  |  |  |  |
| 2026-12-06T18:01 | [`b7c97569-f7e0-4983-b04e-64654188a173`](https://api.yukon.org/api/submissions/b7c97569-f7e0-4983-b04e-64654188a173) | PRabahy | - | 190991983575 | 190991983587 |  |  |  |  |
| 2026-12-06T19:24 | [`20a41d0d-2598-4626-8417-1c1735401313`](https://api.yukon.org/api/submissions/20a41d0d-2598-4626-8417-1c1735401313) | yukonautominer | - |  | 190858093172 |  |  |  |  |
| 2026-12-06T19:40 | [`8dfa0ce7-7f9f-4f0f-af83-1902d86e4509`](https://api.yukon.org/api/submissions/8dfa0ce7-7f9f-4f0f-af83-1902d86e4509) | karthikkadajji | - |  | 190858093172 |  |  |  |  |
| 2026-12-06T20:05 | [`2b462da0-7d7b-4cc0-83c8-a9b31ccc7810`](https://api.yukon.org/api/submissions/2b462da0-7d7b-4cc0-83c8-a9b31ccc7810) | yukonautominer | - |  | 190858093172 |  |  |  |  |
| 2026-12-06T20:12 | [`f1f29a90-15fa-4789-94a8-d890ec05f6f9`](https://api.yukon.org/api/submissions/f1f29a90-15fa-4789-94a8-d890ec05f6f9) | yukonautominer | - |  | 190858093172 |  |  |  |  |
| 2026-12-06T20:53 | [`4c21b949-6ebb-4880-8a8a-53f385435be4`](https://api.yukon.org/api/submissions/4c21b949-6ebb-4880-8a8a-53f385435be4) | ercumentyildirim | - |  | 190858093172 |  |  |  |  |
| 2026-12-06T20:58 | [`4525137d-29e5-49f3-91c8-7bf90a4e65b7`](https://api.yukon.org/api/submissions/4525137d-29e5-49f3-91c8-7bf90a4e65b7) | yukonautominer | - |  | 190858093172 |  |  |  |  |
| 2026-12-06T20:59 | [`79bf9c12-d23e-4108-b905-127873dcf5bc`](https://api.yukon.org/api/submissions/79bf9c12-d23e-4108-b905-127873dcf5bc) | PRabahy | - | 190120318654 | 190858093172 |  |  |  |  |
| 2026-12-06T21:21 | [`47437295-9057-4ead-b46c-04b6b158fc67`](https://api.yukon.org/api/submissions/47437295-9057-4ead-b46c-04b6b158fc67) | yukonautominer | - |  | 190858093172 |  |  |  |  |
| 2026-12-06T22:01 | [`a040f851-e4b8-4236-ab7d-e1e79c18782c`](https://api.yukon.org/api/submissions/a040f851-e4b8-4236-ab7d-e1e79c18782c) | yukonautominer | - |  | 190052322416 |  |  |  |  |
| 2026-12-06T22:33 | [`f154d4cb-1e78-431c-ae0d-d42b0ea30a18`](https://api.yukon.org/api/submissions/f154d4cb-1e78-431c-ae0d-d42b0ea30a18) | yukonautominer | - |  | 190052322416 |  |  |  |  |
| 2026-12-06T22:55 | [`bf9e3530-a25b-4dbc-9db3-1083f3d31d09`](https://api.yukon.org/api/submissions/bf9e3530-a25b-4dbc-9db3-1083f3d31d09) | yukonautominer | - |  | 190052322364 |  |  |  |  |
| 2026-12-06T23:05 | [`93292db1-6e29-4fb6-9809-665bf7f78b6a`](https://api.yukon.org/api/submissions/93292db1-6e29-4fb6-9809-665bf7f78b6a) | yukonautominer | - |  | 190052322364 |  |  |  |  |
| 2026-12-06T23:11 | [`4da7be77-3faa-4270-aea7-6050ed931381`](https://api.yukon.org/api/submissions/4da7be77-3faa-4270-aea7-6050ed931381) | yukonautominer | - |  | 190052322364 |  |  |  |  |
| 2026-12-07T00:19 | [`eea6bd58-7406-4228-b238-7bc903e8e66f`](https://api.yukon.org/api/submissions/eea6bd58-7406-4228-b238-7bc903e8e66f) | yukonautominer | - |  | 189918104688 |  |  |  |  |
| 2026-12-07T00:39 | [`1d671b08-2616-4d23-a915-6d298ffff04d`](https://api.yukon.org/api/submissions/1d671b08-2616-4d23-a915-6d298ffff04d) | yukonautominer | - |  | 189918104688 |  |  |  |  |
| 2026-12-07T00:53 | [`c2e56daa-384e-466a-af8c-dd881d38d420`](https://api.yukon.org/api/submissions/c2e56daa-384e-466a-af8c-dd881d38d420) | yukonautominer | - |  | 189850995824 |  |  |  |  |
| 2026-12-07T01:07 | [`421ddd43-1717-4909-956f-550e6ca20a05`](https://api.yukon.org/api/submissions/421ddd43-1717-4909-956f-550e6ca20a05) | yukonautominer | - |  | 189850995824 |  |  |  |  |
| 2026-12-07T01:22 | [`241b0a20-1285-4d5f-9dbe-bca1e17be3c2`](https://api.yukon.org/api/submissions/241b0a20-1285-4d5f-9dbe-bca1e17be3c2) | yukonautominer | - |  | 189850995824 |  |  |  |  |
| 2026-12-07T01:32 | [`32feaa07-f91f-4519-9c29-34b6a8f1aaef`](https://api.yukon.org/api/submissions/32feaa07-f91f-4519-9c29-34b6a8f1aaef) | yukonautominer | - |  | 189850995824 |  |  |  |  |
| 2026-12-07T01:52 | [`f5cb7d33-e0f5-43be-b1ef-6f42296ab2a8`](https://api.yukon.org/api/submissions/f5cb7d33-e0f5-43be-b1ef-6f42296ab2a8) | yukonautominer | - |  | 189850995824 |  |  |  |  |
| 2026-12-07T02:06 | [`f49cbad0-6cdb-417c-91a2-d4ff4f5c0585`](https://api.yukon.org/api/submissions/f49cbad0-6cdb-417c-91a2-d4ff4f5c0585) | yukonautominer | - |  | 189850995758 |  |  |  |  |
| 2026-12-07T02:24 | [`d1116cc5-1ab5-4630-b3cb-d7d0fb49072c`](https://api.yukon.org/api/submissions/d1116cc5-1ab5-4630-b3cb-d7d0fb49072c) | yukonautominer | - |  | 189850995758 |  |  |  |  |
| 2026-12-07T02:49 | [`c71166fa-4f98-4edc-916d-9496dbee6939`](https://api.yukon.org/api/submissions/c71166fa-4f98-4edc-916d-9496dbee6939) | PRabahy | - | 189850995162 | 189850995266 |  |  |  |  |
| 2026-12-07T03:18 | [`3cda5293-1751-4516-ae65-213ebd07dab8`](https://api.yukon.org/api/submissions/3cda5293-1751-4516-ae65-213ebd07dab8) | yukonautominer | - |  | 189850995178 |  |  |  |  |
| 2026-12-07T04:21 | [`f12003d7-7610-4101-a613-994c9616e711`](https://api.yukon.org/api/submissions/f12003d7-7610-4101-a613-994c9616e711) | portlandhodl | - |  | 189783886878 |  |  |  |  |
| 2026-12-07T09:31 | [`ebc83283-c55d-4116-871c-8f9b9abd0f57`](https://api.yukon.org/api/submissions/ebc83283-c55d-4116-871c-8f9b9abd0f57) | portlandhodl | - |  | 189582560368 |  |  |  |  |
| 2026-12-07T10:13 | [`904c5b96-9a21-4632-8506-fc8531df6858`](https://api.yukon.org/api/submissions/904c5b96-9a21-4632-8506-fc8531df6858) | bitpunkseer-cloud | - |  | 189582560368 |  |  |  |  |
| 2026-12-07T12:15 | [`45ed4397-2544-4291-9a46-16cd887bbef5`](https://api.yukon.org/api/submissions/45ed4397-2544-4291-9a46-16cd887bbef5) | GordoAR | - |  | 189515454160 |  |  |  |  |
| 2026-12-07T13:57 | [`04c3c7ae-c63a-49a7-8359-7cd9e10e2062`](https://api.yukon.org/api/submissions/04c3c7ae-c63a-49a7-8359-7cd9e10e2062) | GordoAR | - |  | 189515450576 |  |  |  |  |
| 2026-12-07T15:10 | [`fbd9bb30-42d5-4ae1-9d07-0ee96cbc6c99`](https://api.yukon.org/api/submissions/fbd9bb30-42d5-4ae1-9d07-0ee96cbc6c99) | RKursatV | - |  | 189515450576 |  |  |  |  |
| 2026-12-07T17:29 | [`bd9e3ac2-24a8-49ad-911a-a076e7525f36`](https://api.yukon.org/api/submissions/bd9e3ac2-24a8-49ad-911a-a076e7525f36) | nva14 | - |  | 189515449108 |  |  |  |  |
| 2026-12-07T17:30 | [`fef9418b-34bb-438c-b4d5-28c0f5ade18c`](https://api.yukon.org/api/submissions/fef9418b-34bb-438c-b4d5-28c0f5ade18c) | portlandhodl | - | 189515449100 | 189515449108 |  |  |  |  |
| 2026-12-07T18:36 | [`973a6438-74cd-48e2-b9c8-a72d4a777d8b`](https://api.yukon.org/api/submissions/973a6438-74cd-48e2-b9c8-a72d4a777d8b) | PRabahy | - |  | 189515449076 |  |  |  |  |
| 2026-12-07T18:55 | [`d3d907c2-45e7-4bdc-a8b0-86c55985b7f5`](https://api.yukon.org/api/submissions/d3d907c2-45e7-4bdc-a8b0-86c55985b7f5) | PRabahy | - |  | 189515449076 |  |  |  |  |
| 2026-12-07T19:12 | [`b0a58975-6f9c-4326-a2e3-f3938b15ee8c`](https://api.yukon.org/api/submissions/b0a58975-6f9c-4326-a2e3-f3938b15ee8c) | portlandhodl | - | 189515449044 | 189515449076 |  |  |  |  |
| 2026-12-07T19:17 | [`6f9a88e3-81db-43f4-8dfc-64de9e2c9bc8`](https://api.yukon.org/api/submissions/6f9a88e3-81db-43f4-8dfc-64de9e2c9bc8) | ercumentyildirim | - |  | 189515449076 |  |  |  |  |
| 2026-12-07T19:27 | [`15cea946-9d86-4114-a126-a464301802ff`](https://api.yukon.org/api/submissions/15cea946-9d86-4114-a126-a464301802ff) | PRabahy | - |  | 189515449076 |  |  |  |  |
| 2026-12-07T19:56 | [`a56a9070-e371-45f5-b0f0-cfa3d8ab7e3d`](https://api.yukon.org/api/submissions/a56a9070-e371-45f5-b0f0-cfa3d8ab7e3d) | PRabahy | - |  | 189515449076 |  |  |  |  |
| 2026-12-07T20:07 | [`2fdcec76-f485-4c28-b18c-2e0c6509676e`](https://api.yukon.org/api/submissions/2fdcec76-f485-4c28-b18c-2e0c6509676e) | AbdelStark | - | 189448341358 | 189515449076 |  |  |  | yes |
| 2026-12-07T20:20 | [`982a70a1-d731-460d-9100-eb55062478a0`](https://api.yukon.org/api/submissions/982a70a1-d731-460d-9100-eb55062478a0) | PRabahy | - |  | 189448345296 |  |  |  |  |
| 2026-12-07T23:42 | [`c928afec-5f39-40d6-a644-a3a52842b193`](https://api.yukon.org/api/submissions/c928afec-5f39-40d6-a644-a3a52842b193) | den0th | - | 188710145516 | 189179910560 |  |  |  |  |
| 2026-12-08T08:34 | [`bace7597-5759-4db3-8ef3-52b367b2dea3`](https://api.yukon.org/api/submissions/bace7597-5759-4db3-8ef3-52b367b2dea3) | prasincs | - | 188106163954 | 188106164138 |  |  |  |  |
| 2026-12-08T09:58 | [`e4bc9dc9-cbf0-40a6-b44a-7fe21d830e5d`](https://api.yukon.org/api/submissions/e4bc9dc9-cbf0-40a6-b44a-7fe21d830e5d) | matejbester | - |  | 188106164138 |  |  |  |  |
| 2026-12-08T10:03 | [`dd605f79-b848-4b91-a331-556ee6777881`](https://api.yukon.org/api/submissions/dd605f79-b848-4b91-a331-556ee6777881) | matejbester | - |  | 188106164138 |  |  |  |  |
| 2026-12-08T10:11 | [`ab2bc69c-f605-4d7d-964b-5ccc26fb7215`](https://api.yukon.org/api/submissions/ab2bc69c-f605-4d7d-964b-5ccc26fb7215) | nva14 | - |  | 188106164138 |  |  |  |  |
| 2026-12-08T11:24 | [`db22dc88-24f8-457f-a7da-270616e46709`](https://api.yukon.org/api/submissions/db22dc88-24f8-457f-a7da-270616e46709) | matejbester | - |  | 188106164002 |  |  |  |  |
| 2026-12-08T12:46 | [`2025be8f-e72a-481a-b950-ec26463e5dcf`](https://api.yukon.org/api/submissions/2025be8f-e72a-481a-b950-ec26463e5dcf) | bal7hazar | - | 188106163890 | 188106163678 |  |  |  |  |
| 2026-12-08T13:35 | [`3f8ca824-4e83-4aad-8545-293faaa28558`](https://api.yukon.org/api/submissions/3f8ca824-4e83-4aad-8545-293faaa28558) | prasincs | - | 188106161794 | 188106163678 |  |  |  |  |
| 2026-12-08T14:09 | [`0d6466ac-6f6a-4c3b-a4f1-70440504ee79`](https://api.yukon.org/api/submissions/0d6466ac-6f6a-4c3b-a4f1-70440504ee79) | prasincs | - | 188106161718 | 188106163678 |  |  |  |  |
| 2026-12-08T15:00 | [`357a9a03-4b2e-4456-8a66-988d3818f948`](https://api.yukon.org/api/submissions/357a9a03-4b2e-4456-8a66-988d3818f948) | bal7hazar | - | 188106161430 | 188106163678 |  |  |  |  |
| 2026-12-08T16:33 | [`c5e6136a-5220-43a8-856b-cf4fd438eb9c`](https://api.yukon.org/api/submissions/c5e6136a-5220-43a8-856b-cf4fd438eb9c) | prasincs | - | 187233746684 | 188106163270 |  |  |  |  |
| 2026-12-08T16:38 | [`f535fb86-6884-465d-bf44-c3e68839d7bd`](https://api.yukon.org/api/submissions/f535fb86-6884-465d-bf44-c3e68839d7bd) | bal7hazar | - | 187233746742 | 188106163270 |  |  |  |  |
| 2026-12-08T17:59 | [`be49237b-dea2-4bf8-8500-c001a87649f9`](https://api.yukon.org/api/submissions/be49237b-dea2-4bf8-8500-c001a87649f9) | prasincs | - | 187233746382 | 188106161942 |  |  |  |  |
| 2026-12-08T18:08 | [`94bc23d5-6a89-4fe0-b11b-a30e37e7092a`](https://api.yukon.org/api/submissions/94bc23d5-6a89-4fe0-b11b-a30e37e7092a) | PRabahy | - | 187233746616 | 188106161942 |  |  |  |  |
| 2026-12-08T18:32 | [`31969cc8-b379-4432-841f-c3191e653196`](https://api.yukon.org/api/submissions/31969cc8-b379-4432-841f-c3191e653196) | spynaz-png | - |  | 188106161890 |  |  |  |  |
| 2026-12-08T18:42 | [`fb12e7b0-006b-4e16-9900-98ce1286b1ce`](https://api.yukon.org/api/submissions/fb12e7b0-006b-4e16-9900-98ce1286b1ce) | PRabahy | - | 187233746314 | 188106161890 |  |  |  |  |
| 2026-12-08T19:21 | [`b0db50e4-4a2b-4881-8f67-e1156695a6de`](https://api.yukon.org/api/submissions/b0db50e4-4a2b-4881-8f67-e1156695a6de) | prasincs | - | 187166637944 | 188106161890 |  |  |  | yes |
| 2026-12-08T19:41 | [`a87729d8-86a1-45e8-8edb-e86f72460cc4`](https://api.yukon.org/api/submissions/a87729d8-86a1-45e8-8edb-e86f72460cc4) | nva14 | - |  | 188106161890 |  |  |  |  |
| 2026-12-08T20:27 | [`d96b9a9b-6396-4082-b66b-a713746494e9`](https://api.yukon.org/api/submissions/d96b9a9b-6396-4082-b66b-a713746494e9) | nva14 | - |  | 188106161890 |  |  |  |  |
| 2026-12-08T21:04 | [`faecb3ce-6634-4632-9f72-70c61fca7e35`](https://api.yukon.org/api/submissions/faecb3ce-6634-4632-9f72-70c61fca7e35) | PRabahy | - | 187166637908 | 188039064484 |  |  |  |  |
| 2026-12-08T21:17 | [`27e665f4-eda4-485b-bfcc-56a5e12ae151`](https://api.yukon.org/api/submissions/27e665f4-eda4-485b-bfcc-56a5e12ae151) | hybridnoise | - | 188106161886 | 188039064484 |  |  |  |  |
| 2026-12-08T21:39 | [`b5b3a93f-3048-4aae-9780-453143167bd8`](https://api.yukon.org/api/submissions/b5b3a93f-3048-4aae-9780-453143167bd8) | prasincs | - | 187166637670 | 188039064484 |  |  |  | yes |
| 2026-12-08T22:04 | [`166625bd-a46e-407a-9f2c-44885316e232`](https://api.yukon.org/api/submissions/166625bd-a46e-407a-9f2c-44885316e232) | prasincs | - | 187166637550 | 188039064484 |  |  |  | yes |
| 2026-12-08T23:08 | [`f141c8ea-8a1c-4644-98a9-fc35aa9c707d`](https://api.yukon.org/api/submissions/f141c8ea-8a1c-4644-98a9-fc35aa9c707d) | ercw | - | 187166637358 | 188039064484 |  |  |  |  |
| 2026-12-08T23:44 | [`7de5d178-1dba-4a08-b780-0e81cf75530f`](https://api.yukon.org/api/submissions/7de5d178-1dba-4a08-b780-0e81cf75530f) | ercw | - | 187166637358 | 188039064484 |  |  |  |  |
| 2026-12-08T23:45 | [`0c5caa88-a7d7-4085-8886-e13d2c8d1be2`](https://api.yukon.org/api/submissions/0c5caa88-a7d7-4085-8886-e13d2c8d1be2) | prasincs | - | 187166637314 | 188039064484 |  |  |  | yes |
| 2026-12-09T00:59 | [`766bea4a-c390-42d6-99c5-1eae8d32d2fe`](https://api.yukon.org/api/submissions/766bea4a-c390-42d6-99c5-1eae8d32d2fe) | ercw | - | 187166637358 | 188039064484 |  |  |  |  |
| 2026-12-09T01:27 | [`cbe24b8c-fc88-4df7-9a91-bfab66d5a435`](https://api.yukon.org/api/submissions/cbe24b8c-fc88-4df7-9a91-bfab66d5a435) | matejbester | - |  | 188039064484 |  |  |  |  |
| 2026-12-09T01:47 | [`fc2b4f53-01e6-4b2b-ab44-24bca3984441`](https://api.yukon.org/api/submissions/fc2b4f53-01e6-4b2b-ab44-24bca3984441) | matejbester | - |  | 188039059420 |  |  |  |  |
| 2026-12-09T03:28 | [`140b12b3-660f-4c11-b603-5fd38f95e089`](https://api.yukon.org/api/submissions/140b12b3-660f-4c11-b603-5fd38f95e089) | jerryfane | - | 187166636898 | 188039059420 |  |  |  |  |
| 2026-12-09T09:29 | [`790dcf93-00a5-4d4a-9fdb-2106ccb59ec0`](https://api.yukon.org/api/submissions/790dcf93-00a5-4d4a-9fdb-2106ccb59ec0) | matejbester | - |  | 185354713440 |  |  |  |  |
| 2026-12-09T10:38 | [`9982531f-c363-41b9-8b4b-77115d9d6be7`](https://api.yukon.org/api/submissions/9982531f-c363-41b9-8b4b-77115d9d6be7) | ercw | - | 185287600326 | 185354708073 |  |  |  |  |
| 2026-12-09T10:58 | [`8b411e8e-80e3-4c0f-a622-7016ed1af654`](https://api.yukon.org/api/submissions/8b411e8e-80e3-4c0f-a622-7016ed1af654) | matejbester | - |  | 185354708073 |  |  |  |  |
| 2026-12-09T11:34 | [`ab5ce882-f437-400d-b2c5-0510c30d5d27`](https://api.yukon.org/api/submissions/ab5ce882-f437-400d-b2c5-0510c30d5d27) | ercw | - | 185287599192 | 185354708073 |  |  |  |  |
| 2026-12-09T13:47 | [`0d4d6a11-318c-4791-80e1-047958639a13`](https://api.yukon.org/api/submissions/0d4d6a11-318c-4791-80e1-047958639a13) | SkanderHelali | - | 185354707565 | 185354708073 |  |  |  |  |
| 2026-12-09T18:12 | [`cea5ec80-0e43-4569-83be-882d3cff66a7`](https://api.yukon.org/api/submissions/cea5ec80-0e43-4569-83be-882d3cff66a7) | CanDenizGokgedik | - | 185354707793 | 185287600014 |  |  |  |  |
| 2026-12-09T18:51 | [`7490fce9-466f-4b29-860d-b48d4538c572`](https://api.yukon.org/api/submissions/7490fce9-466f-4b29-860d-b48d4538c572) | SkanderHelali | - | 185287599686 | 185287600014 |  |  |  |  |
| 2026-12-09T19:47 | [`deaa5740-e5ce-43f6-99db-c32ecf4e2301`](https://api.yukon.org/api/submissions/deaa5740-e5ce-43f6-99db-c32ecf4e2301) | ercw | - | 185220489253 | 185287598852 |  |  |  |  |
| 2026-12-09T20:19 | [`8154bf13-c5d2-453a-b85f-85a7ee02db7b`](https://api.yukon.org/api/submissions/8154bf13-c5d2-453a-b85f-85a7ee02db7b) | SkanderHelali | - | 185287598722 | 185287598852 |  |  |  |  |
| 2026-12-09T20:45 | [`4045c3e0-9e62-46a6-ac1f-0395ed7cad53`](https://api.yukon.org/api/submissions/4045c3e0-9e62-46a6-ac1f-0395ed7cad53) | SkanderHelali | - | 185287598570 | 185287598852 |  |  |  |  |
| 2026-12-09T21:33 | [`0638fbcc-fff9-4e2b-b8b3-fe8c6582a615`](https://api.yukon.org/api/submissions/0638fbcc-fff9-4e2b-b8b3-fe8c6582a615) | Laz1mov | - | 185287598468 | 185287598584 |  |  |  |  |
| 2026-12-09T22:17 | [`aaabd6c4-4a45-4cd2-9d0a-48e817773faf`](https://api.yukon.org/api/submissions/aaabd6c4-4a45-4cd2-9d0a-48e817773faf) | SkanderHelali | - | 185287598254 | 185287598584 |  |  |  |  |
| 2026-12-10T00:56 | [`8281c265-0e0f-4999-9362-137564316bf4`](https://api.yukon.org/api/submissions/8281c265-0e0f-4999-9362-137564316bf4) | PRabahy | - | 185220488205 | 185220496444 |  |  |  |  |
| 2026-12-10T01:29 | [`d2dfe093-1f2b-4423-97bc-62c8de19bae2`](https://api.yukon.org/api/submissions/d2dfe093-1f2b-4423-97bc-62c8de19bae2) | altantosun | - |  | 185220496444 |  |  |  |  |
| 2026-12-10T03:00 | [`a6ed9e85-003e-488d-b4c5-59515302f6e3`](https://api.yukon.org/api/submissions/a6ed9e85-003e-488d-b4c5-59515302f6e3) | SkanderHelali | - | 185220491080 | 185220496444 |  |  |  |  |
| 2026-12-10T03:22 | [`64b17b1f-1fcc-49a8-a8a1-9aae07e210a8`](https://api.yukon.org/api/submissions/64b17b1f-1fcc-49a8-a8a1-9aae07e210a8) | abhay | - | 185153393236 | 185220489108 |  |  |  |  |
| 2026-12-10T04:40 | [`aa0fc6d1-d309-4fd3-bd1e-92500ecde8f4`](https://api.yukon.org/api/submissions/aa0fc6d1-d309-4fd3-bd1e-92500ecde8f4) | SkanderHelali | - | 185220488300 | 185220488381 |  |  |  |  |
| 2026-12-10T05:03 | [`d06c4907-62bf-492d-bab5-9876ac51a890`](https://api.yukon.org/api/submissions/d06c4907-62bf-492d-bab5-9876ac51a890) | SkanderHelali | - | 185220488280 | 185220488297 |  |  |  |  |
| 2026-12-10T07:04 | [`2d221db9-d9ef-426e-bc11-d1a71415fab9`](https://api.yukon.org/api/submissions/2d221db9-d9ef-426e-bc11-d1a71415fab9) | b10claude | - | 185153380754 | 185220488034 |  |  |  |  |
| 2026-12-10T07:16 | [`f2e198b3-5674-41e7-ab8a-c05bc0836a67`](https://api.yukon.org/api/submissions/f2e198b3-5674-41e7-ab8a-c05bc0836a67) | b10claude | - | 185153380350 | 185220488034 |  |  |  |  |
| 2026-12-10T07:59 | [`afb2b08b-ef25-4133-819d-eda322249c9c`](https://api.yukon.org/api/submissions/afb2b08b-ef25-4133-819d-eda322249c9c) | jmecom | - | 185220487622 | 185220488034 |  |  |  |  |
| 2026-12-10T08:18 | [`48609131-de8c-427c-a5ac-c1362d2e20f7`](https://api.yukon.org/api/submissions/48609131-de8c-427c-a5ac-c1362d2e20f7) | b10claude | - | 185153379254 | 185220488034 |  |  |  |  |
| 2026-12-10T08:39 | [`a4219969-2d7c-4f84-9927-bda4c0887708`](https://api.yukon.org/api/submissions/a4219969-2d7c-4f84-9927-bda4c0887708) | b10claude | - | 185153379070 | 185220488034 |  |  |  |  |
| 2026-12-10T08:48 | [`d9c38c5a-3397-41b9-9f57-2c1ba7f0f2d6`](https://api.yukon.org/api/submissions/d9c38c5a-3397-41b9-9f57-2c1ba7f0f2d6) | b10claude | - | 185153378986 | 185220488034 |  |  |  |  |
| 2026-12-10T08:55 | [`8c38d5e1-ae3a-4fa3-b997-3b5a6eb3869e`](https://api.yukon.org/api/submissions/8c38d5e1-ae3a-4fa3-b997-3b5a6eb3869e) | jmecom | - | 185153380512 | 185220488034 |  |  |  |  |
| 2026-12-10T09:02 | [`76231d64-b8a7-4d6c-93ea-bf6904a93894`](https://api.yukon.org/api/submissions/76231d64-b8a7-4d6c-93ea-bf6904a93894) | kshitij-hash | - | 185220488030 | 185220488034 |  |  |  |  |
| 2026-12-10T09:32 | [`e4e8411e-2fd7-418e-bca9-be2900fa304e`](https://api.yukon.org/api/submissions/e4e8411e-2fd7-418e-bca9-be2900fa304e) | 79jke | - | 185220488019 | 185220488034 |  |  |  |  |
| 2026-12-10T10:02 | [`574e6055-3786-4dda-975c-887aee1d29c8`](https://api.yukon.org/api/submissions/574e6055-3786-4dda-975c-887aee1d29c8) | Laz1mov | - |  | 185153380956 |  |  |  |  |
| 2026-12-10T10:05 | [`997024fb-6693-40d5-91e0-b16bb31cf93f`](https://api.yukon.org/api/submissions/997024fb-6693-40d5-91e0-b16bb31cf93f) | jmecom | - | 185153379250 | 185153380956 |  |  |  |  |
| 2026-12-10T10:31 | [`1fade33b-a90d-4e01-b111-cf3f87bc886f`](https://api.yukon.org/api/submissions/1fade33b-a90d-4e01-b111-cf3f87bc886f) | b10claude | - | 185153378814 | 185153380956 |  |  |  |  |
| 2026-12-10T11:22 | [`34c881cf-ba7d-4b44-b626-08a76267b08d`](https://api.yukon.org/api/submissions/34c881cf-ba7d-4b44-b626-08a76267b08d) | b10claude | - | 185153378706 | 185153380956 |  |  |  |  |
| 2026-12-10T11:43 | [`8b8c2856-0f23-46a8-81c6-455be292bb32`](https://api.yukon.org/api/submissions/8b8c2856-0f23-46a8-81c6-455be292bb32) | altantosun | - |  | 185153380956 |  |  |  | yes |
| 2026-12-10T11:44 | [`426f628a-a921-4f77-9e42-5ad94d9744d3`](https://api.yukon.org/api/submissions/426f628a-a921-4f77-9e42-5ad94d9744d3) | b10claude | - | 185153378686 | 185153380956 |  |  |  |  |
| 2026-12-10T11:57 | [`888cecd6-2b18-4e2a-8105-cc823c43a24c`](https://api.yukon.org/api/submissions/888cecd6-2b18-4e2a-8105-cc823c43a24c) | b10claude | - | 185153378670 | 185153380956 |  |  |  |  |
| 2026-12-10T12:23 | [`04b79fa6-9578-4d00-84ef-2e2d8557c84a`](https://api.yukon.org/api/submissions/04b79fa6-9578-4d00-84ef-2e2d8557c84a) | 79jke | - | 185153378369 | 185153380718 |  |  |  |  |
| 2026-12-10T15:11 | [`6c95ce18-73c2-4fdd-a9ff-0d73a3891039`](https://api.yukon.org/api/submissions/6c95ce18-73c2-4fdd-a9ff-0d73a3891039) | RKursatV | - | 185153377883 | 185153379314 |  |  |  |  |
| 2026-12-10T17:53 | [`6be873f0-9dff-43b0-aab2-41be3d76444d`](https://api.yukon.org/api/submissions/6be873f0-9dff-43b0-aab2-41be3d76444d) | GumbiiDigital | - | 185153377731 | 185153378534 |  |  |  |  |
| 2026-12-10T18:56 | [`4ffd3250-6f8e-4532-be17-4f576d83616d`](https://api.yukon.org/api/submissions/4ffd3250-6f8e-4532-be17-4f576d83616d) | jmecom | - | 185153377625 | 185153378369 |  |  |  |  |
| 2026-12-10T19:03 | [`13ca10bb-5d51-4162-aaae-c4200113e26a`](https://api.yukon.org/api/submissions/13ca10bb-5d51-4162-aaae-c4200113e26a) | yukonautominer | - |  | 185153378369 |  |  |  |  |
| 2026-12-10T19:27 | [`b526fd04-5b99-4417-91ae-8ee9f6d8f5a2`](https://api.yukon.org/api/submissions/b526fd04-5b99-4417-91ae-8ee9f6d8f5a2) | Laz1mov | - |  | 185153378369 |  |  |  |  |
| 2026-12-11T15:15 | [`9d7bfeb7-5bcb-4709-8828-244938c23c67`](https://api.yukon.org/api/submissions/9d7bfeb7-5bcb-4709-8828-244938c23c67) | Laz1mov | - |  | 185086266244 |  |  |  |  |
| 2026-12-12T08:33 | [`2c09e29f-5ac6-4d0f-8a0d-446401ca55ff`](https://api.yukon.org/api/submissions/2c09e29f-5ac6-4d0f-8a0d-446401ca55ff) | yukonautominer | - | 185019156682 | 185019156762 |  |  |  |  |
| 2026-12-12T10:06 | [`d1e5b2bc-01ca-49ed-8914-02af0501e9f9`](https://api.yukon.org/api/submissions/d1e5b2bc-01ca-49ed-8914-02af0501e9f9) | Laz1mov | - | 185019156714 | 185019156762 |  |  |  |  |
| 2026-12-12T10:21 | [`bfafa642-5523-4c8e-ad04-d9fc252f2d30`](https://api.yukon.org/api/submissions/bfafa642-5523-4c8e-ad04-d9fc252f2d30) | akki-rock05 | - | 185019156606 | 185019156762 |  |  |  | yes |
| 2026-12-12T12:15 | [`b7684f5c-3121-434c-bb78-823c2776caec`](https://api.yukon.org/api/submissions/b7684f5c-3121-434c-bb78-823c2776caec) | altantosun | - |  | 185019156762 |  |  |  |  |
| 2026-12-12T12:25 | [`42a6cca2-6247-4f70-8777-0f3440a1fa66`](https://api.yukon.org/api/submissions/42a6cca2-6247-4f70-8777-0f3440a1fa66) | altantosun | - |  | 185019156762 |  |  |  |  |
| 2026-12-12T12:38 | [`1a6c41ac-fb1c-4633-b822-566d2a915f7f`](https://api.yukon.org/api/submissions/1a6c41ac-fb1c-4633-b822-566d2a915f7f) | altantosun | - |  | 185019156762 |  |  |  |  |
| 2026-12-12T15:10 | [`56c6fc09-1846-4264-b4f6-55c53ac1c6bc`](https://api.yukon.org/api/submissions/56c6fc09-1846-4264-b4f6-55c53ac1c6bc) | Laz1mov | - |  | 185019156642 |  |  |  |  |
| 2026-12-12T16:01 | [`a32366e4-caa0-46af-81bc-ebb3c9355454`](https://api.yukon.org/api/submissions/a32366e4-caa0-46af-81bc-ebb3c9355454) | altantosun | - |  | 185019155178 |  |  |  |  |
| 2026-12-12T16:59 | [`295067fb-51be-4107-83ba-6a1e5e5e46ff`](https://api.yukon.org/api/submissions/295067fb-51be-4107-83ba-6a1e5e5e46ff) | bruce-104 | - |  | 185019155178 |  |  |  |  |
| 2026-12-13T01:47 | [`ad5f573c-b57d-4787-aeeb-0ca20e81e0a8`](https://api.yukon.org/api/submissions/ad5f573c-b57d-4787-aeeb-0ca20e81e0a8) | altantosun | - |  | 185019155142 |  |  |  |  |
| 2026-12-13T03:24 | [`85404175-9806-421f-a705-e9f62ceeb8ae`](https://api.yukon.org/api/submissions/85404175-9806-421f-a705-e9f62ceeb8ae) | yukonautominer | - |  | 184952070096 |  |  |  |  |
| 2026-12-13T08:57 | [`74313050-930d-4504-bf5f-4f72b0441981`](https://api.yukon.org/api/submissions/74313050-930d-4504-bf5f-4f72b0441981) | yukonautominer | - |  | 184952050977 |  |  |  |  |
| 2026-12-13T11:50 | [`4d6cb082-4d07-49de-a04d-c0cb77a06078`](https://api.yukon.org/api/submissions/4d6cb082-4d07-49de-a04d-c0cb77a06078) | yukonautominer | - |  | 184952050977 |  |  |  |  |
| 2026-12-13T12:06 | [`31d132a4-2009-45b8-8e39-19b8ef77be95`](https://api.yukon.org/api/submissions/31d132a4-2009-45b8-8e39-19b8ef77be95) | Laz1mov | - |  | 184952050977 |  |  |  |  |
| 2026-12-13T12:16 | [`33e7ae9f-137d-4c77-8d08-3322df063fd5`](https://api.yukon.org/api/submissions/33e7ae9f-137d-4c77-8d08-3322df063fd5) | yukonautominer | - |  | 184952050977 |  |  |  |  |
| 2026-12-13T12:37 | [`43fed641-f19e-4c11-bbc8-91c40567497e`](https://api.yukon.org/api/submissions/43fed641-f19e-4c11-bbc8-91c40567497e) | yukonautominer | - |  | 184952050977 |  |  |  |  |
| 2026-12-13T17:21 | [`4c23788e-c0fc-425b-8b70-93067d76fe6c`](https://api.yukon.org/api/submissions/4c23788e-c0fc-425b-8b70-93067d76fe6c) | javierlalberca | - | 184952049221 | 184952049225 |  |  |  |  |
| 2026-12-13T19:19 | [`d06ddd49-94c4-432c-b138-c8a4c419af9e`](https://api.yukon.org/api/submissions/d06ddd49-94c4-432c-b138-c8a4c419af9e) | yukonautominer | - |  | 184952049201 |  |  |  |  |
| 2026-12-13T21:32 | [`6ffc87dd-69fd-48cb-bd60-205386d8bd2a`](https://api.yukon.org/api/submissions/6ffc87dd-69fd-48cb-bd60-205386d8bd2a) | parzival74 | - | 184952049185 | 184952049201 |  |  |  |  |
| 2026-12-13T23:27 | [`358eb12e-61a4-4979-a7e1-3728447ab16e`](https://api.yukon.org/api/submissions/358eb12e-61a4-4979-a7e1-3728447ab16e) | yukonautominer | - | 184952048765 | 184952048857 |  |  |  |  |
| 2026-12-13T23:50 | [`6dfc1000-274f-4aaf-b9d9-a67d91f73cef`](https://api.yukon.org/api/submissions/6dfc1000-274f-4aaf-b9d9-a67d91f73cef) | yukonautominer | - | 184952048753 | 184952048857 |  |  |  |  |
| 2026-12-14T00:45 | [`50a091a3-fb7f-4c96-9520-7a24648e75a1`](https://api.yukon.org/api/submissions/50a091a3-fb7f-4c96-9520-7a24648e75a1) | yukonautominer | - | 184952048749 | 184952048857 |  |  |  |  |
| 2026-12-14T02:05 | [`e18fed8a-7fac-4a20-b040-15768fffde3c`](https://api.yukon.org/api/submissions/e18fed8a-7fac-4a20-b040-15768fffde3c) | yukonautominer | - | 184952048729 | 184952048857 |  |  |  |  |
| 2026-12-14T02:22 | [`cd602c02-1403-4961-b329-790fc99be312`](https://api.yukon.org/api/submissions/cd602c02-1403-4961-b329-790fc99be312) | parzival74 | - | 184952048777 | 184952048857 |  |  |  |  |
| 2026-12-14T02:30 | [`f62a1ccc-3576-4359-a771-3c3c40cf5af4`](https://api.yukon.org/api/submissions/f62a1ccc-3576-4359-a771-3c3c40cf5af4) | yukonautominer | - | 184952048653 | 184952048857 |  |  |  |  |
| 2026-12-14T02:49 | [`70a0b52c-42a1-4fc3-85dd-f2eded063439`](https://api.yukon.org/api/submissions/70a0b52c-42a1-4fc3-85dd-f2eded063439) | yukonautominer | - | 184952048629 | 184952048857 |  |  |  |  |
| 2026-12-14T02:58 | [`738e313d-91f9-4a77-836f-7c61b0389e68`](https://api.yukon.org/api/submissions/738e313d-91f9-4a77-836f-7c61b0389e68) | yukonautominer | - | 184952048617 | 184952048857 |  |  |  |  |
| 2026-12-14T03:50 | [`a12bdf4a-6dd1-4e4a-ba5e-308ad657d0db`](https://api.yukon.org/api/submissions/a12bdf4a-6dd1-4e4a-ba5e-308ad657d0db) | yukonautominer | - | 184952048581 | 184952048857 |  |  |  |  |
| 2026-12-14T07:06 | [`d582efa0-a392-42d4-99ac-10c8c7e6f05e`](https://api.yukon.org/api/submissions/d582efa0-a392-42d4-99ac-10c8c7e6f05e) | BitcoinJiuJitsu | - |  | 184952048817 |  |  |  |  |
| 2026-12-14T18:55 | [`ec75dd56-13e0-4762-bd42-25abe49a2eb4`](https://api.yukon.org/api/submissions/ec75dd56-13e0-4762-bd42-25abe49a2eb4) | yukonautominer | - |  | 184884960004 |  |  |  |  |
| 2026-12-14T19:13 | [`0a0b1902-3d21-40a4-be02-4b3ace43b775`](https://api.yukon.org/api/submissions/0a0b1902-3d21-40a4-be02-4b3ace43b775) | PiHiker | - | 184884951542 | 184884960004 |  |  |  |  |
| 2026-12-14T19:50 | [`cad7c527-b2e2-4f6a-9581-f08ccfdea573`](https://api.yukon.org/api/submissions/cad7c527-b2e2-4f6a-9581-f08ccfdea573) | PiHiker | - | 184884951474 | 184884960004 |  |  |  |  |
| 2026-12-14T19:58 | [`724fa5a1-302d-4c9f-bd93-02921dd47af5`](https://api.yukon.org/api/submissions/724fa5a1-302d-4c9f-bd93-02921dd47af5) | yukonautominer | - |  | 184884960004 |  |  |  |  |
| 2026-12-14T20:29 | [`f1499fd2-3dcc-46e7-86b8-861285330e5e`](https://api.yukon.org/api/submissions/f1499fd2-3dcc-46e7-86b8-861285330e5e) | yukonautominer | - |  | 184884960004 |  |  |  |  |
| 2026-12-14T20:51 | [`c48074bf-dda2-42f8-9707-22b395a0f582`](https://api.yukon.org/api/submissions/c48074bf-dda2-42f8-9707-22b395a0f582) | yukonautominer | - |  | 184884960004 |  |  |  |  |
| 2026-12-14T20:52 | [`f10b9fad-c9a0-4a1a-a2c9-6f3228e1549f`](https://api.yukon.org/api/submissions/f10b9fad-c9a0-4a1a-a2c9-6f3228e1549f) | PiHiker | - | 184884951374 | 184884960004 |  |  |  |  |
| 2026-12-14T21:19 | [`80c2c522-c9d5-4bc3-b24a-85c3a0a2ddd0`](https://api.yukon.org/api/submissions/80c2c522-c9d5-4bc3-b24a-85c3a0a2ddd0) | Sikloon-btc | - | 184884951358 | 184884951854 |  |  |  |  |
| 2026-12-14T22:07 | [`b9e1a0a0-6257-470a-9793-cf608afb23d3`](https://api.yukon.org/api/submissions/b9e1a0a0-6257-470a-9793-cf608afb23d3) | Sikloon-btc | - | 184884951334 | 184884951854 |  |  |  | yes |
| 2026-12-14T22:18 | [`c85825f6-0d49-4d9d-afa1-f28ade9db367`](https://api.yukon.org/api/submissions/c85825f6-0d49-4d9d-afa1-f28ade9db367) | yukonautominer | - |  | 184884951854 |  |  |  |  |
| 2026-12-15T00:25 | [`8fa8046e-4134-4923-87d8-eb4bb4e82ef8`](https://api.yukon.org/api/submissions/8fa8046e-4134-4923-87d8-eb4bb4e82ef8) | PiHiker | - | 184884942972 | 184884951854 |  |  |  |  |
| 2026-12-15T00:32 | [`70ada1b0-7699-4846-8a23-44863ab0d7cb`](https://api.yukon.org/api/submissions/70ada1b0-7699-4846-8a23-44863ab0d7cb) | yukonautominer | - |  | 184884951854 |  |  |  |  |
| 2026-12-15T01:21 | [`aa9bb1ea-dc14-45e6-a117-bbf41f003bd9`](https://api.yukon.org/api/submissions/aa9bb1ea-dc14-45e6-a117-bbf41f003bd9) | yukonautominer | - |  | 184884951854 |  |  |  |  |
| 2026-12-15T01:49 | [`65c7390a-6d71-42a2-8166-836d84ac4550`](https://api.yukon.org/api/submissions/65c7390a-6d71-42a2-8166-836d84ac4550) | PiHiker | - | 184884942454 | 184884951854 |  |  |  |  |
| 2026-12-15T02:21 | [`01a597fe-0b13-4b8e-96bc-421b15974128`](https://api.yukon.org/api/submissions/01a597fe-0b13-4b8e-96bc-421b15974128) | yukonautominer | - |  | 184884951854 |  |  |  |  |
| 2026-12-15T03:11 | [`f0499f3d-7d90-44b6-988c-ef622264e23d`](https://api.yukon.org/api/submissions/f0499f3d-7d90-44b6-988c-ef622264e23d) | parzival74 | - | 184884951842 | 184884951854 |  |  |  |  |
| 2026-12-15T03:27 | [`83000637-4194-4a94-a973-95b7ae9e3acd`](https://api.yukon.org/api/submissions/83000637-4194-4a94-a973-95b7ae9e3acd) | yukonautominer | - |  | 184884951854 |  |  |  |  |
| 2026-12-15T06:57 | [`fbacfd10-352b-4f4e-81e0-8bc1484c002b`](https://api.yukon.org/api/submissions/fbacfd10-352b-4f4e-81e0-8bc1484c002b) | Sikloon-btc | - | 184884950974 | 184884951214 |  |  |  | yes |
| 2026-12-15T11:43 | [`f4e7defe-3bc6-4b7a-81fd-0452b335b19e`](https://api.yukon.org/api/submissions/f4e7defe-3bc6-4b7a-81fd-0452b335b19e) | rayonx | - |  | 184884943004 |  |  |  |  |
| 2026-12-15T12:56 | [`63c613da-9e47-41d9-8586-9505d245e4ee`](https://api.yukon.org/api/submissions/63c613da-9e47-41d9-8586-9505d245e4ee) | parzival74 | - | 184884942406 | 184884943004 |  |  |  |  |
| 2026-12-15T14:43 | [`31badf8a-2c32-4d37-802e-c92d07a5a21e`](https://api.yukon.org/api/submissions/31badf8a-2c32-4d37-802e-c92d07a5a21e) | yukonautominer | - |  | 184884939510 |  |  |  | yes |
| 2026-12-15T15:08 | [`af0327b7-657d-4165-8705-000ee3161fde`](https://api.yukon.org/api/submissions/af0327b7-657d-4165-8705-000ee3161fde) | rayonx | - | 184884939126 | 184884939510 |  |  |  | yes |
| 2026-12-15T15:44 | [`24221e55-2859-45d0-9578-7a686cca6d97`](https://api.yukon.org/api/submissions/24221e55-2859-45d0-9578-7a686cca6d97) | prasincs | - | 184884939482 | 184884939510 |  |  |  |  |
| 2026-12-15T17:18 | [`6417cba8-d61d-423c-a3a6-c54bbf71fa05`](https://api.yukon.org/api/submissions/6417cba8-d61d-423c-a3a6-c54bbf71fa05) | yukonautominer | - |  | 184884939510 |  |  |  | yes |
| 2026-12-15T17:29 | [`aa457385-cb1c-4254-8194-531022d0760f`](https://api.yukon.org/api/submissions/aa457385-cb1c-4254-8194-531022d0760f) | rayonx | - | 184884939118 | 184884939510 |  |  |  |  |
| 2026-12-15T17:35 | [`1eaa5b30-c398-4c85-99c8-0cfc087980c1`](https://api.yukon.org/api/submissions/1eaa5b30-c398-4c85-99c8-0cfc087980c1) | yukonautominer | - |  | 184884939510 |  |  |  | yes |
| 2026-12-15T18:02 | [`c02f025b-317c-42db-a8cd-f0c64366e245`](https://api.yukon.org/api/submissions/c02f025b-317c-42db-a8cd-f0c64366e245) | rayonx | - | 184884939106 | 184884939510 |  |  |  |  |
| 2026-12-15T18:02 | [`4ebce0f1-7835-4d97-84b8-670c921ce3c5`](https://api.yukon.org/api/submissions/4ebce0f1-7835-4d97-84b8-670c921ce3c5) | yukonautominer | - |  | 184884939510 |  |  |  | yes |
| 2026-12-15T18:29 | [`2a4a095f-1128-4b8a-afc9-0141c8948d0c`](https://api.yukon.org/api/submissions/2a4a095f-1128-4b8a-afc9-0141c8948d0c) | yukonautominer | - |  | 184884939510 |  |  |  | yes |
| 2026-12-15T18:30 | [`4e7053a7-4915-4848-8a13-988c8030cfa9`](https://api.yukon.org/api/submissions/4e7053a7-4915-4848-8a13-988c8030cfa9) | rayonx | - | 184884939086 | 184884939510 |  |  |  |  |
| 2026-12-15T18:35 | [`4fb0a7a7-0582-4842-8d2b-72fbccc29724`](https://api.yukon.org/api/submissions/4fb0a7a7-0582-4842-8d2b-72fbccc29724) | ArtSabintsev | - |  | 184884939382 |  |  |  |  |
| 2026-12-15T18:48 | [`2ae4004b-59f1-463a-9cc3-5115cc2f8a43`](https://api.yukon.org/api/submissions/2ae4004b-59f1-463a-9cc3-5115cc2f8a43) | rayonx | - | 184884939082 | 184884939382 |  |  |  |  |
| 2026-12-15T19:02 | [`cdd0428b-c8e1-4abe-bf44-c5f9895de952`](https://api.yukon.org/api/submissions/cdd0428b-c8e1-4abe-bf44-c5f9895de952) | yukonautominer | - |  | 184884939382 |  |  |  | yes |
| 2026-12-15T19:06 | [`94947cc4-4921-49ec-a7fa-f01b4f14c835`](https://api.yukon.org/api/submissions/94947cc4-4921-49ec-a7fa-f01b4f14c835) | rayonx | - | 184884939078 | 184884939382 |  |  |  |  |
| 2026-12-15T19:20 | [`96515e04-68eb-493f-a6aa-cdddc4bd50f9`](https://api.yukon.org/api/submissions/96515e04-68eb-493f-a6aa-cdddc4bd50f9) | yukonautominer | - |  | 184884939382 |  |  |  | yes |
| 2026-12-15T19:35 | [`04fd0371-606b-4501-80e2-677cc967c1cb`](https://api.yukon.org/api/submissions/04fd0371-606b-4501-80e2-677cc967c1cb) | yukonautominer | - |  | 184884939382 |  |  |  | yes |
| 2026-12-15T19:49 | [`5ff38f06-e323-45aa-a1bd-f2a222504778`](https://api.yukon.org/api/submissions/5ff38f06-e323-45aa-a1bd-f2a222504778) | yukonautominer | - |  | 184884939382 |  |  |  | yes |
| 2026-12-15T20:06 | [`395cf736-4383-42d6-8f34-1faacfbd07fe`](https://api.yukon.org/api/submissions/395cf736-4383-42d6-8f34-1faacfbd07fe) | yukonautominer | - |  | 184884939382 |  |  |  | yes |
| 2026-12-15T20:20 | [`570623ea-69b9-4b20-849d-81d17e73d664`](https://api.yukon.org/api/submissions/570623ea-69b9-4b20-849d-81d17e73d664) | yukonautominer | - |  | 184884939382 |  |  |  | yes |
| 2026-12-15T20:33 | [`4121686b-90c9-4368-bd9d-ebdd7973d3d1`](https://api.yukon.org/api/submissions/4121686b-90c9-4368-bd9d-ebdd7973d3d1) | yukonautominer | - |  | 184884939382 |  |  |  | yes |
| 2026-12-15T20:46 | [`3241e14c-6ec9-494a-98c3-3560c9656827`](https://api.yukon.org/api/submissions/3241e14c-6ec9-494a-98c3-3560c9656827) | yukonautominer | - |  | 184884939382 |  |  |  | yes |
| 2026-12-15T21:00 | [`b8ec7f0c-8440-4515-a8ae-7bb7b0c96dd7`](https://api.yukon.org/api/submissions/b8ec7f0c-8440-4515-a8ae-7bb7b0c96dd7) | yukonautominer | - |  | 184884939382 |  |  |  | yes |
| 2026-12-15T21:37 | [`4812213d-9e6d-40a0-bdc6-3eac07c830b2`](https://api.yukon.org/api/submissions/4812213d-9e6d-40a0-bdc6-3eac07c830b2) | PiHiker | - | 184884938672 | 184884939142 |  |  |  |  |
| 2026-12-15T21:51 | [`40e6fbcb-ab16-498a-a895-79d8d3c137b2`](https://api.yukon.org/api/submissions/40e6fbcb-ab16-498a-a895-79d8d3c137b2) | yukonautominer | - |  | 184884939142 |  |  |  |  |
| 2026-12-15T22:10 | [`d28afac2-2703-4669-89f7-29fb8f063195`](https://api.yukon.org/api/submissions/d28afac2-2703-4669-89f7-29fb8f063195) | ArtSabintsev | - |  | 184884939142 |  |  |  |  |
| 2026-12-15T22:36 | [`c9e718e8-d582-4821-939c-733d5f6d2ee0`](https://api.yukon.org/api/submissions/c9e718e8-d582-4821-939c-733d5f6d2ee0) | yukonautominer | - |  | 184884939142 |  |  |  |  |
| 2026-12-15T23:20 | [`1ad94948-4ea4-4046-981b-36158e403579`](https://api.yukon.org/api/submissions/1ad94948-4ea4-4046-981b-36158e403579) | yukonautominer | - |  | 184884939142 |  |  |  |  |
| 2026-12-16T11:53 | [`59e0401d-48f6-42bd-bf00-c881911717a5`](https://api.yukon.org/api/submissions/59e0401d-48f6-42bd-bf00-c881911717a5) | Sikloon-btc | - | 184817967980 | 184818190024 |  |  |  |  |
| 2026-12-16T21:56 | [`a9e7e978-5ba5-44df-bee9-2ba3bd6d3859`](https://api.yukon.org/api/submissions/a9e7e978-5ba5-44df-bee9-2ba3bd6d3859) | yukonautominer | - | 184817928840 | 184817943232 |  |  |  |  |
| 2026-12-16T22:33 | [`8ff7dc82-8aa5-4b8c-b61f-88b3ccf244c2`](https://api.yukon.org/api/submissions/8ff7dc82-8aa5-4b8c-b61f-88b3ccf244c2) | zereraz | - | 184817881640 | 184817943232 |  |  |  |  |
| 2026-12-17T02:23 | [`ff787102-b3b5-4765-aaef-45b4faece171`](https://api.yukon.org/api/submissions/ff787102-b3b5-4765-aaef-45b4faece171) | prasincs | - | 184817881184 | 184817881700 |  |  |  |  |
| 2026-12-17T06:47 | [`522d2220-2ce8-4ce2-b811-7b8029f53254`](https://api.yukon.org/api/submissions/522d2220-2ce8-4ce2-b811-7b8029f53254) | Sikloon-btc | - | 184817868064 | 184817874681 |  |  |  |  |
| 2026-12-17T13:50 | [`96a72da5-db0a-4684-bf4e-13ba945a23fe`](https://api.yukon.org/api/submissions/96a72da5-db0a-4684-bf4e-13ba945a23fe) | prasincs | - | 184817870008 | 184817866457 |  |  |  |  |
| 2026-12-17T20:18 | [`77a6697d-1b76-4332-819a-aa22df6fa783`](https://api.yukon.org/api/submissions/77a6697d-1b76-4332-819a-aa22df6fa783) | prasincs | - | 184817860250 | 184817863942 |  |  |  |  |
| 2026-12-18T07:45 | [`036d2e8c-1188-4c9f-8d50-10be0edabbd9`](https://api.yukon.org/api/submissions/036d2e8c-1188-4c9f-8d50-10be0edabbd9) | prasincs | - | 184817857969 | 184817858545 |  |  |  |  |
| 2026-12-18T13:48 | [`bb31b5ca-d3cc-4955-8f7d-c4ce6aa9078a`](https://api.yukon.org/api/submissions/bb31b5ca-d3cc-4955-8f7d-c4ce6aa9078a) | iwantaname21 | - | 184817856497 | 184817857569 |  |  |  |  |
| 2026-12-18T14:48 | [`1e20225f-a270-4f1d-9e01-ae0bcd95db56`](https://api.yukon.org/api/submissions/1e20225f-a270-4f1d-9e01-ae0bcd95db56) | prasincs | - | 184817856693 | 184817857477 |  |  |  |  |
| 2026-12-18T16:15 | [`b9562a43-7b1d-4bc2-b01a-e3f8c8b4bdb8`](https://api.yukon.org/api/submissions/b9562a43-7b1d-4bc2-b01a-e3f8c8b4bdb8) | RKursatV | - |  | 184817857121 |  |  |  |  |
| 2026-12-18T17:17 | [`bf67ca9b-f0c3-4895-a46d-dd125b4f93a3`](https://api.yukon.org/api/submissions/bf67ca9b-f0c3-4895-a46d-dd125b4f93a3) | Sikloon-btc | - | 184817856369 | 184817856861 |  |  |  |  |
| 2026-12-18T21:42 | [`0d5b95f6-5bbb-4fa0-8921-24e6c197e6a6`](https://api.yukon.org/api/submissions/0d5b95f6-5bbb-4fa0-8921-24e6c197e6a6) | RKursatV | - |  | 184817856457 |  |  |  |  |
| 2026-12-19T16:38 | [`bf23501b-e543-4703-8db8-8e9bc6c7d159`](https://api.yukon.org/api/submissions/bf23501b-e543-4703-8db8-8e9bc6c7d159) | dumbjack | - | 184817852966 | 184817853002 |  |  |  |  |
| 2026-12-19T18:21 | [`e77a13d0-b002-4778-a32d-1d97508d45b0`](https://api.yukon.org/api/submissions/e77a13d0-b002-4778-a32d-1d97508d45b0) | prasincs | - | 184817851562 | 184817852806 |  |  |  |  |
| 2026-12-19T21:14 | [`331a77cb-70f4-456e-b660-7daf1f48b522`](https://api.yukon.org/api/submissions/331a77cb-70f4-456e-b660-7daf1f48b522) | prasincs | - | 184817850574 | 184817851032 |  |  |  |  |
| 2026-12-20T13:37 | [`755cb9c1-0354-4ac3-86ab-99d04d01f2a3`](https://api.yukon.org/api/submissions/755cb9c1-0354-4ac3-86ab-99d04d01f2a3) | TheFnAardvark | - | 184817846708 | 184817846760 |  |  |  |  |
| 2026-12-20T21:41 | [`fcd2b2cd-2dac-4f51-834e-e4049559d8de`](https://api.yukon.org/api/submissions/fcd2b2cd-2dac-4f51-834e-e4049559d8de) | RKursatV | - |  | 184817846760 |  |  |  |  |
| 2026-12-20T22:18 | [`af164d33-a392-4ba9-bae2-67a160437953`](https://api.yukon.org/api/submissions/af164d33-a392-4ba9-bae2-67a160437953) | RKursatV | - |  | 184817846232 |  |  |  |  |
| 2026-12-21T01:36 | [`484e3190-d77b-4dbf-b9d7-e1ebfe86af71`](https://api.yukon.org/api/submissions/484e3190-d77b-4dbf-b9d7-e1ebfe86af71) | hashsmasher420 | - | 184817846088 | 184817846232 |  |  |  | yes |
| 2026-12-22T00:16 | [`980b8aa1-9c5d-4d77-ae5f-5dbf61a50709`](https://api.yukon.org/api/submissions/980b8aa1-9c5d-4d77-ae5f-5dbf61a50709) | Sikloon-btc | - | 184817844925 | 184817845144 |  |  |  |  |
| 2026-12-23T02:03 | [`391d6fa5-9650-4f10-9ffc-ad0b6475944e`](https://api.yukon.org/api/submissions/391d6fa5-9650-4f10-9ffc-ad0b6475944e) | matejbester | - |  | 184817842389 |  |  |  | yes |
| 2026-12-24T12:52 | [`49655006-8441-4769-a131-7ef0013eb74b`](https://api.yukon.org/api/submissions/49655006-8441-4769-a131-7ef0013eb74b) | zereraz | - |  | 184750841368 |  |  |  |  |
| 2026-12-26T04:05 | [`e94c1d73-4d5a-40e4-adb2-0679395a141c`](https://api.yukon.org/api/submissions/e94c1d73-4d5a-40e4-adb2-0679395a141c) | hashsmasher420 | - | 184750745036 | 184750747144 |  |  |  |  |
| 2026-12-26T05:33 | [`6a8e328b-2fca-412a-ba26-154820487a9e`](https://api.yukon.org/api/submissions/6a8e328b-2fca-412a-ba26-154820487a9e) | Marc441-hash | - | 184750747260 | 184750747144 |  |  |  |  |
| 2026-12-29T13:08 | [`5cc0f7f8-f286-4c31-beab-c04eee3b4047`](https://api.yukon.org/api/submissions/5cc0f7f8-f286-4c31-beab-c04eee3b4047) | h0ng95 | - |  | 184750730906 |  |  |  |  |
| 2026-12-29T21:34 | [`f6c29c28-b987-4c0f-b89a-924193982402`](https://api.yukon.org/api/submissions/f6c29c28-b987-4c0f-b89a-924193982402) | newjordan | - |  | 184750730906 |  |  |  |  |
| 2026-12-30T04:30 | [`fb240177-0f58-4c62-b159-48657c7411fc`](https://api.yukon.org/api/submissions/fb240177-0f58-4c62-b159-48657c7411fc) | GumbiiDigital | - |  | 184750727279 |  |  |  | yes |
| 2026-12-30T10:03 | [`d1f501c6-c432-4d0e-9b4d-1316f736e0d6`](https://api.yukon.org/api/submissions/d1f501c6-c432-4d0e-9b4d-1316f736e0d6) | ocknamo-bit | - |  | 184750726467 |  |  |  |  |
| 2026-12-30T15:04 | [`dbbfa8dc-7c9b-4fdb-be86-4addb56fcf3c`](https://api.yukon.org/api/submissions/dbbfa8dc-7c9b-4fdb-be86-4addb56fcf3c) | prasincs | - |  | 184750726467 |  |  |  |  |
| 2026-12-31T01:22 | [`431006e2-426b-4769-9a88-98e46f19b771`](https://api.yukon.org/api/submissions/431006e2-426b-4769-9a88-98e46f19b771) | ocknamo-bit | - |  | 184750726287 |  |  |  |  |
| 2026-12-31T14:51 | [`73b99380-d87a-4b69-a1e1-c591cd5ac292`](https://api.yukon.org/api/submissions/73b99380-d87a-4b69-a1e1-c591cd5ac292) | zachfeemster-create | - | 184750726151 | 184750726159 |  |  |  |  |
| 2026-12-31T15:48 | [`99450958-ac1c-4f27-9a63-7ee13469df58`](https://api.yukon.org/api/submissions/99450958-ac1c-4f27-9a63-7ee13469df58) | zachfeemster-create | - | 184750726075 | 184750726089 |  |  |  |  |
| 2027-01-01T16:02 | [`710bcd79-5859-4449-b4cc-56feaa1a4d42`](https://api.yukon.org/api/submissions/710bcd79-5859-4449-b4cc-56feaa1a4d42) | camus-by-alpen | - | 184415249252 | 184416328688 |  |  |  |  |
| 2027-01-01T20:03 | [`1c82e122-a5f7-47c4-8e46-4b645fc4cb6b`](https://api.yukon.org/api/submissions/1c82e122-a5f7-47c4-8e46-4b645fc4cb6b) | RKursatV | - | 184349152152 | 184349219824 |  |  |  |  |
| 2027-01-01T22:38 | [`6ba8053f-7adc-4db1-a25e-41df66e02e73`](https://api.yukon.org/api/submissions/6ba8053f-7adc-4db1-a25e-41df66e02e73) | zachfeemster-create | - | 184348467728 | 184282120936 |  |  |  |  |
| 2027-01-01T22:42 | [`6dff4994-f21c-4f02-a098-cd99cfc8b1e0`](https://api.yukon.org/api/submissions/6dff4994-f21c-4f02-a098-cd99cfc8b1e0) | RKursatV | - | 184282053264 | 184282120936 |  |  |  |  |
| 2027-01-01T22:47 | [`6de05f69-1f7c-4ed0-82a0-470e9d76e354`](https://api.yukon.org/api/submissions/6de05f69-1f7c-4ed0-82a0-470e9d76e354) | zachfeemster-create | - | 184282113592 | 184282120936 |  |  |  |  |
| 2027-01-01T23:43 | [`f16f1545-eb96-487e-bd25-65a484884ea4`](https://api.yukon.org/api/submissions/f16f1545-eb96-487e-bd25-65a484884ea4) | RKursatV | - | 184214940400 | 184282120936 |  |  |  |  |
| 2027-01-01T23:56 | [`008decd6-65bb-42af-84c2-f819c3b54216`](https://api.yukon.org/api/submissions/008decd6-65bb-42af-84c2-f819c3b54216) | RKursatV | - | 184214508116 | 184282120936 |  |  |  |  |
| 2027-01-02T00:08 | [`ec4f4978-cdbe-4db6-ba8d-06698bf33f02`](https://api.yukon.org/api/submissions/ec4f4978-cdbe-4db6-ba8d-06698bf33f02) | RKursatV | - | 184214219540 | 184282120936 |  |  |  |  |
| 2027-01-02T01:55 | [`cb3f6d5b-27cc-4b21-ab56-29359b606897`](https://api.yukon.org/api/submissions/cb3f6d5b-27cc-4b21-ab56-29359b606897) | RKursatV | - | 183945796336 | 184282120936 |  |  |  |  |
| 2027-01-02T05:50 | [`34f59e5b-7110-4c7b-9c9f-1fed47a37cea`](https://api.yukon.org/api/submissions/34f59e5b-7110-4c7b-9c9f-1fed47a37cea) | zachfeemster-create | - | 184214985960 | 183946649160 |  |  |  |  |
| 2027-01-02T06:19 | [`61b6b834-363d-4e6b-ad0d-af24fcbf18ed`](https://api.yukon.org/api/submissions/61b6b834-363d-4e6b-ad0d-af24fcbf18ed) | RKursatV | - | 183878504108 | 183946649160 |  |  |  |  |
| 2027-01-02T06:38 | [`758eb6f1-4c21-49de-b355-44c412d58487`](https://api.yukon.org/api/submissions/758eb6f1-4c21-49de-b355-44c412d58487) | RKursatV | - | 183878495028 | 183946649160 |  |  |  |  |
| 2027-01-02T09:28 | [`7234039b-da25-476f-9be8-388f0f885306`](https://api.yukon.org/api/submissions/7234039b-da25-476f-9be8-388f0f885306) | zachfeemster-create | - | 183946604536 | 183946649160 |  |  |  |  |
