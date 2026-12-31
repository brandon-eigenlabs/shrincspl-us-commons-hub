---
id: s2721-global-sum-ring-arbitrage
title: "Layered-ring negative closures (Paired2753 J9/Next60Num envelope): single-global-sum arbitrage (2,721 B), modeled 174-bit join_fields rings (D=44..46), 85/84 upper-chain cuts, and evaluated decoupled D in {43,44,45} rings (2,705-2,737 B)"
role: negative-result
status: refuted-negative
licence: CC-BY-4.0
cites: [cohen2026ringgolf, cohen2026layeredring]
submissions: [9ed622a4-72be-4805-a59b-469983948fc3]
relations:
  - { rel: bounds, target: leads/s2753-signature-feasibility.md }
  - { rel: related, target: papers/cohen2026ringgolf.md }
  - { rel: related, target: negatives/s2721-short-middle-gate.md }
  - { rel: related, target: negatives/s2752-path-matching-cost.md }
---

# Layered-ring negative closures (`Paired2753` `J9` / `Next60Num` envelope): single-global-sum (`2,721 B`), modeled `174`-bit `join_fields` rings (`D = 44..46`), `85`/`84` upper chains, and evaluated decoupled `D in {43, 44, 45}` rings (`2,705`–`2,737 B`)

**Four concrete sub-`2,753 B` layered-ring and upper-chain parameter families fail the SHRINCS+ multi-signature security or retry-aware signing gates under zero-Monte-Carlo analytical lower bounds within the `Paired2753`-inherited proof envelope.** All findings come from a local audit evaluated against the [then-promoted `2,753`-byte reference (former `#1`, contract `658ea49d`, PR `#1151`)](../submissions/9ed622a4.md), with no Yukon submission filed. Do not spend formalization or RV64IM porting effort on any of these four excluded envelopes unless a new proof or signature architecture changes the assumptions stated below.

> **Constructive scope boundary:** These refutations apply specifically to the modeled envelopes below and do **not** close all layered-ring designs below `2,753 B`. The same audit identifies a decoupled `12`-block `D = 46` layered ring at `S = 2,752 B` (`B12_4x10_3_2_W2201` + `2752_canC_10_3_10`) that clears the zero-MC security, percolation, signing, and standalone RV64IM cycle gates in mathematical and Python/C++ verification (not yet formalized in Lean 4 or built into a live submission; tracked in the open [signature-size lead](../leads/s2753-signature-feasibility.md)).

## Model Assumptions & Tested Envelope

Every refutation below is evaluated inside the fixed `Paired2753` (`658ea49d`) SHRINCS+ security and signing-budget model:
- **Multi-signature security gate (`J9` Windows `H..O`):** Window ceiling `c / acc = 5.514598 × 10^-34`, `J9Bill.signedBand.excess = 0.054577 · c`, and `CodeWJ9Cost.lean` `highRows` tail bounds (`q = 29..94`, `U in {16, 32, 64}`).
- **Signing & verify budgets:** Exact `Next60Num` upper-tree + FTS signing recurrence (`3,744,993.8` eq baseline vs `3,744,996` limit) and universal verify cap `V_ring <= floor(4121 · S / 5024) - 1,736` (`482`, `495`, `509`, `521` compressions at `S = 2,705, 2,721, 2,737, 2,752 B` respectively; `481` at `S = 2,704 B`, `495` at `S = 2,720 B`).
- **Ring interface assumptions:**
  - *Section 2 (inherited `174`-bit `join_fields` interface):* `RANKS_base(D) = 255 · 2^{166 - D}`, preserving `owner.py`'s `CAP[0..2] = (4, 6, 8)` with exact DP over cap allocations `[4..11]` and `g in [6, 35], s in [0, min(g - 1, 12)]` (plus adversarial relaxation `END = 50, g_min = 4, s_cap = 49` for `D = 44`).
  - *Section 4 (decoupled `256`-bit `H_msg` interface):* One `256`-bit `H_msg` call reserves `Z_POS` (`41.362` b) + `T_CARRY = 98,000` (`16.580` b) + `U_MAX = 64` (`6.000` b) = `63.943` bits, leaving `192.057` bits for `(route in [0, 2^D), b_0, ..., b_{B-1})` via zero-bias mixed-radix rejection sampling (`acc <= 1/98,000 <= 2^-16`). Evaluated grid covers `D in {43, 44, 45}`, `B in {8, 10}`, `CAP in {7, 8}`, and `W` up to the `Next60Num` limit (`W <= 2,371`).

## 1. Single-global-sum `2,721 B` layered ring (`D = 44, TOTAL = 152, W = 2,049`): cross-signature sum arbitrage from `q = 2`

Component checks (`Numbers.lean`, `Buckets.lean`, `Layout.lean`, `Opening.lean`, `7` unit tests, `31,552` RV64IM hash inputs across `64` cases), `Next60Num` analytical signing (`+93,622.9` eq headroom), subcritical `B = 2` percolation (`q <= 94`, transition near `q ~= 710`), and RV64IM verify cycles (standalone ring-verifier bound `79,238 + 15d in [80,813, 81,428]` cycles for `105 <= d <= 146`, giving projected whole-verifier totals of `540,150` cycles conservative [`+4,050` margin] or `428,451` cycles with static embedded tables [`+115,749` margin] vs the `544,200`-cycle ceiling at `2,229 / 2,231` compressions) all passed.

However, combining **one global fixed sum (`TOTAL = 152`)** across `45` digits with modular width **`W = 2,049`** creates severe **cross-signature sum arbitrage ("rich prefix -> rich suffix")**:
- At `q = 1` (`U = 16`), exact coverage is `2.620 × 10^-54` (`11` orders tighter than `Paired2753`'s `2.718 × 10^-43`).
- At just **`q = 2` (`U = 16`)**, two independent signatures collide at row `j_m in [7..41]` with exact Markov probability `1 / 2049` (`j_m >= 10`), unlocking spare sum `Delta = P_1 + 7 + Suf_2 - 152` (saddle `Delta* = +62` at `j_m = 25`, `peak_cov = 8.113 × 10^-28`). The exact zero-MC single-crossing lower bound is **`E[cov] >= 2.490 × 10^-35`** — **`14,659×` worse** than `Paired2753` (`1.699 × 10^-39`; `U = 32`: `23,452×`; `U = 64`: `34,837×`).
- Against the J9 Windows `H..O` ceiling (`c / acc = 5.514598 × 10^-34`), disjoint 1-hop crossings alone hit **`1.950×–2.210×`**, exact `k`-hop (`k = 0..10`) hits **`22.91×–28.02×`**, and 7-load Rao-Blackwellized exact-DP Monte Carlo (`N = 1,000`) hits **`63.26×–102.93×`**.
- **Tested parameter rescues fail under a single global sum:** tightening `acc` (`1.584×` max sign cap still fails), widening `W` (`2,305`, `2,335`, `2,561`, or hypothetical `1,000,003`), raising `TOTAL = 154` (makes security worse), or extending to `D = 45` (`2,737 B`, still `2,235×` worse at `q = 2`).

## 2. Modeled inherited `174`-bit `join_fields` layered-ring family (`D = 44, 45, 46`): `NO-GO`

Under `Paired2753`'s inherited `174`-bit ticket interface (`RANKS_base(D) = 255 · 2^{166 - D}`, `CAP[0..2] = (4, 6, 8)`, exact DP over cap allocations `[4..11]` and `g in [6, 35], s in [0, min(g - 1, 12)]`), maximum feasible local-block counts are strictly bounded:
- **`D = 44` (`2,721 B`, `B_max = 1`):** `B = 2` falls `4.17` bits short (`125.83` vs `129.9944` bits; even unbalanced `3|41` [`-2.97` b] and adversarial `END = 50, g_min = 4, s_cap = 49` at `1|43` [`128.37` b, `-1.62` b] fall short), forcing `B = 1` (refuted above).
- **`D = 45` (`2,737 B`, `B_max = 2`):** `B = 3` is infeasible (`-3.91` bits balanced; `-3.07` b at `3|21|21`). `B = 2` fits (`129.12` b, `W_max = 2,245`) and crushes different-owner (`L = -1`) crossings, **but fails exact all-`L` `q = 2` coverage by `18.1×–91.5×`** (`22|23` and `30|15`) via same-owner prefix sharing in `B0` + `mod W` re-merge in `B1`, and fails Block-DP MC on Windows `H..O` by `1.08×–1.85×`.
- **`D = 46` (`2,752 B`, `B_max = 3`) — triple-block heavy-tail closure:** Although `N = 10,000` joint MC on `D46_B3_19_15_12_W2107` returned `0.117×`, multiplying three independent heavy-tailed blocks (`CV ~= 10`/block -> joint product `CV ~= 1,000`) caused naive MC to miss simultaneous extremes. A **zero-MC strict analytical lower bound** (`m_0 = 3..6` exact prefix splits, `KMAX = 6`) proves single-load failure at `U = 16` (`q = 16: 1.632×`, `q = 18: 3.149×`, `q = 20: 5.678×`, `q = 24: 15.826×` `c/acc`; integrated `[allq] O >= 0.3744×`), and converged independent-block products (`N = 40,000`/block) give **`~1.09× Win H / ~1.59× Win O`** on `19|15|12_W2107` (`1.20×–2.33× H / 1.33×–3.35× O` across every tested sibling `22|15|9`, `18|16|12`, `16|15|15`, `W = 2,049 r = 0.88`, and `W_max = 2,187`). This closes the modeled inherited `174`-bit `join_fields` layered-ring path across `D = 44, 45, 46`.

## 3. Cutting upper chains (`86 -> 85 / 84` chains, `-16 / -32 B`): `NO-GO`

Decomposing real `Next60Num` (`3,744,993.8` eq baseline) against the idealized `4`-layer necessary lower bound (`2,641,342.6` eq) exposes **`+194,240.8` eq** of real HT/FTS offer-search overhead:
- **`85` chains (`(20, 22, 21, 22)`):** exceeds real `Next60Num` by **`+150k..+207k` eq** across `D <= 44` once real overhead is included.
- **`84` chains (`(20, 21, 21, 22)`):** misses even the idealized bound by **`+146k..+328k` eq**.

## 4. Evaluated `D in {43, 44, 45}` (`2,705`–`2,737 B`) decoupled-ticket short-block layered rings: `NO-GO`

Removing `join_fields` via decoupled `256`-bit `H_msg` mixed-radix rejection sampling unlocks `B = 8..10` short blocks, but **every evaluated `D in {43, 44, 45}` configuration fails the zero-MC security gates inside the `Paired2753` `J9` Window `H` / `Next60Num` / `B in {8, 10}` / `CAP in {7, 8}` / `W <= 2,371` envelope**:
- **Methodological trap for Monte Carlo evaluators:** `5,000–20,000`-trial joint MC on `B = 8..10` short blocks underestimated true `Win H / Win O` by **`13×–65×` (`H`) and `13×–95×` (`O`)** due to omitted `sC` (`22×–577×` per block), `sw`, `jump -> m_2`, and `m_0 = 1, q_o = 1` `mod W` crossings combined with route-level heavy tails (`max/sum = 0.63–0.97` even at zero word variance).
- **Sharp Window `H` `signedBand.excess` barrier (`D = 45`, `2,737 B`):** Exact log-binned `diagB` evaluation (`DL = 0.04`) proves **`100.00%` of `E[covDir]` lies at `x ~= 1.2 × 10^-10 >> cut_H ~= 5.4 × 10^-23`**, so no `PathClip.centred` retuning rescues any ring inside `J9` with `LB_v3(Win H) > J9Bill.signedBand.excess = 0.054577 · c`.

| Evaluated Candidate (`D, B, CAP, W`) | `S` (B) | `V / V_max` | Airtight `LB_v3` (`H / O`) | Gate 8B (`H <= 0.05458×`) | Tail `q = 29..94` (`highRows`) | Verdict |
|---|---:|---:|---:|---|---|---|
| `D43_B10_6_5_4x8` (`43, 10, 8, 2049`) | `2,705` | `482 / 482` | `4.2106× / 5.5891×` | FAIL (`77.15×`) & `> 1× c/acc` | FAIL (`6.98× / 8.23×` RB at `q=44`) | `NO-GO` |
| `D44_B8_9_6_6_5x3_4_4` (`44, 8, 8, 2049`) | `2,721` | `495 / 495` | `1.7186× / 2.2499×` | FAIL (`31.49×`) & `> 1× c/acc` | FAIL (`2.98× / 7.95×` RB at `q=44`) | `NO-GO` |
| `D44_B10_5x4_4x6` (`44, 10, 8, 2049` / `W=2169`) | `2,721` / `2,720` | `495 / 495` | `0.7334× / 0.9740×` *(`0.5077×` @ `2169`)* | FAIL (`13.44×` / `9.30×`) *(BP `1.29×` / `1.03×`)* | `0.212×` (RB) | `NO-GO` |
| `D45_B8_9_6_6_5x4_4` (`45, 8, 8, 2049`) | `2,737` | `509 / 509` | `0.3301× / 0.4347×` | FAIL (`6.05×` over Win H) | `0.091×` (RB) | `NO-GO` |
| `D45_B10_7_5_5_4x7` (`45, 10, 8, 2049` / `W=2113`) | `2,737` | `509 / 509` | `0.1519× / 0.2031×` *(`0.1215×` @ `2113`)* | FAIL (`2.78×` / `2.23×` over Win H) | `0.684×` (RB) | `NO-GO` |
| `D45_B10_C7_T11_W2371` (`45, 10, 7, 2371`) | `2,737` | `488 / 509` | `0.0642× / 0.0843×` | FAIL (`1.18×` over Win H) | `0.577×` (UB) | `NO-GO` |

*(All `V_max` ceilings follow `floor(4121 · S / 5024) - 1,736`: `482` at `S = 2,705 B` [whereas `-8`-bit path moduli cutting `S` to `2,704 B` drops `V_max` to `481`, which `V = 482` would also exceed], `495` at both `S = 2,721 B` and `S = 2,720 B`, and `509` at `S = 2,737 B`. Untested configurations outside this evaluated `D in {43, 44, 45}`, `B in {8, 10}`, `CAP in {7, 8}`, `W <= 2,371` grid are not claimed closed by the table alone.)*

## Evidence & Provenance

This negative result summarizes a locally retained, unpublished technical audit report (`shrincs-ring-2721-security-gate-report.md`, SHA-256 `20792e65b6c744d03d3d33942f1e0948aefa4cd676d6b9fc5b96cd2b06b61873`), backed by exact rational/integer Python and C++ verifiers cross-checked to `1.95 × 10^-16` (`D = 45, B = 10`) and `8.81 × 10^-16` (`D = 46, B = 12`) plus toy full-space enumerations (`4,096` and `16,384` transcripts) against `Layr-Labs/shrincs.golf` commit `658ea49d`. No Yukon submission was filed, and the underlying report and scripts remain unpublished locally, so outside readers cannot re-run the audit directly from this hub alone. Revisit these excluded families if a new signature or proof architecture changes the `J9` Window `H` `0.054577 · c` excess cap, replaces the `174`-bit `join_fields` interface (as the open `D = 46, B = 12` lead does), or lowers the `Next60Num` upper-tree signing floor, or when corrected or additional evidence warrants it.

**Hub edition consulted during this local study:** [brandon-eigenlabs/shrincspl-us-commons-hub](https://github.com/brandon-eigenlabs/shrincspl-us-commons-hub/tree/wiki-030) (pinned wiki tag: `wiki-030`, paired store tag: `edition-030`, collection ID: `0428bdc8a50034211e98bf0d3d9cdb9c4c2b81b8a0d8517f99796b2fd7888af1`). The [signature-size lead](../leads/s2753-signature-feasibility.md) and [layered-ring paper note](../papers/cohen2026ringgolf.md) framed the target and highlighted the structural contrast between local fixed-sum blocks and a single global sum.

**Published in:** `edition-034` (`wiki-034`); to cite this published edition, use [`COMMONS.md#cite-this-hub`](../COMMONS.md#cite-this-hub).
