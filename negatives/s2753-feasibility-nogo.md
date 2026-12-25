---
id: s2753-feasibility-nogo
title: "S = 2,753 B (#974-Family) Feasibility NO-GO (7.995-Bit Deficit & Saturated Constraints)"
role: negative-result
status: refuted-negative
licence: CC-BY-4.0
cites: [ren2026bgscc, cohen2026ringgolf, cohen2026layeredring]
submissions: [1b4e4930-2b30-4717-b799-b5c2f9ff13ed, fa51ca0b-01b3-4900-95bf-ad8bd7aaa4d9, 733dc9e1-888e-40ba-9237-1d7a188d8806]
relations:
  - { rel: bounds, target: leads/s2753-signature-feasibility.md }
  - { rel: refutes, target: concepts/s2755-saturation-bounds.md }
  - { rel: motivates, target: papers/cohen2026ringgolf.md }
---

# `S = 2,753 B` (`#974`-Family) Feasibility NO-GO (`7.994560`-Bit Deficit)

> **Navigation:** [Home](../README.md) · [`S = 2,753 B` Lead](../leads/s2753-signature-feasibility.md) · [Candidate New Geometry (`cohen2026ringgolf`)](../papers/cohen2026ringgolf.md) · [Overview](../overview/00-contract-and-thresholds.md)

## Verdict: **NO-GO within the `#974` (`S = 2,754 B`) Architecture**

> **Edition 015 Scope Clarification:** This negative result applies **strictly to parameter re-tuning within the `#974` (`S = 2,754 B`) architecture** and remains valid for `#974`. As anticipated below, a **new round geometry** (six pairs of order-independent middle hash rounds, introduced in [`451bbe68`](../submissions/451bbe68.md) and repaired to pass CI in [`ea9edac5`](../submissions/ea9edac5.md)) officially achieved and promoted **`S = 2,753 B`** on `2026-12-23`, and eight subsequent promotions have compressed it to `A = 46,328 B` ([`8429c644`](../submissions/8429c644.md)).

Breaking `S = 2,753 B` (`22,024` bits, `-8` bits below verified `S = 2,754 B` / `22,032`-bit submissions `#974`–`#1027`) is **mathematically blocked** within the `#974` stateless hash-based signature architecture under the competition contract (`ShrincsGolf/Parameters.lean`, `ShrincsGolf/Statements.lean`). Every active constraint surface is simultaneously tight to **< 0.1% slack**:

| Constraint Surface | Value at `S = 2,754 B` | Limit (`S = 2,754 B`) | Limit (`S = 2,753 B`) | Observed Slack |
|---|---:|---:|---:|---|
| **Exact Wire States** (`log2(total_sig_states)`) | `22,031.994560` bits | `22,032` bits | **`22,024` bits** | **`0.005440` bits** (`7.994560`-bit deficit vs `22,024`; `0.023861` bits total incl. carry rounding) |
| **Verify Compressions** (`1 + 532 + 1,726`) | `2,259` | `2,259` (`floor(4121*2754/5024)`) | **`2,258`** (`floor(4121*2753/5024)`) | **`0` compressions** (`-1` needed for `S = 2,753`) |
| **Adaptive Security `Stride91.signedBand`** | `0.99999964 * 2^-127` | `1.0 * 2^-127` | `1.0 * 2^-127` | **`0.00000036 * 2^-127`** |
| **Adaptive Security `rowG`** (`Q = 761,376..2.03e24`) | `0.99997371 * 2^-127` | `1.0 * 2^-127` | `1.0 * 2^-127` | **`0.00002629 * 2^-127`** |
| **Adaptive Security `rowH..rowO`** | `0.999925..0.986348 * 2^-127` | `1.0 * 2^-127` | `1.0 * 2^-127` | `0.00007536..0.013652 * 2^-127` |
| **Keygen Exponential Moment** (`E[2^(16*N/B)]`) | `65,460.5` (`B = 395,263`) | `65,536` | `65,536` | **`41.1` compressions** (`0.010%`) |
| **Sign Exponential Moment** (`E[2^(16*N/B)]`) | `64,890.9` (`B = 3,744,996`) | `65,536` | `65,536` | **`3,340.4` compressions** (`0.089%`) |
| **HMsg Fuel (`NumSheet.fuel`)** | `340.000005` | `>= 340` | `>= 340` | **`0.000005`** |

## Exact Wire & Mixed-Radix Breakdown (`SkelParams.lean` / `SkelCodec.lean`)

- Salt (`SALT_P = 2^91 - 45`): `91.000` bits (`0.000` slack).
- `1` guard (`STEP1_RADIX = 143 * 2^121`, `HI_1 = 143`): `128.160` bits (`0.000` slack; `142` breaks `guard <= c`).
- `132` chains (`CHAIN_RADIX = 135 * 2^121`, `HI_A = 135`): `16,906.140` bits (`0.000` slack).
- `authTopRem` (`80` raw + `AUTH_TOP_HI = 510`): `88.994` bits (`0.003` slack).
- `auth0Rem` (`4` HT layers, `420` raw + `[94, 78, 94, 81]`): `445.734` bits (`0.016` slack).
- `5` matched-tree nonces (`[8, 3, 8, 5, 3]`, `prod = 2,880`): `11.492` bits (`0.000` slack).
- `36` Merkle path nodes (`4,145` raw + `pathRad`, `prod = 7.316e64`): `4,360.474` bits (`0.000` slack).
- **Total:** `20,829` raw bits + `1,202.994560` mixed-radix bits (`SMALL_BITS = 1,203`) = **`22,031.994560` bits** (`0.005440` bits slack vs `22,032`; **`7.994560`-bit deficit** vs `22,024`).

## Systematic Lever Audit (Why Parameter Re-Tuning Fails)

1. **`HI_A` (`135 -> 134 .. 130`):** Saves `~1.84` bits per decrement, but `circuitCharge = (2^59 + HI_A) / (HI_A * 2^179)` jumps by `+0.007076 * 2^-127` at `HI_A = 134` — overflowing `rowG` slack (`0.00002629 * 2^-127`) by **`269x`** and `Stride91.signedBand` slack (`0.00000036 * 2^-127`) by **`19,500x`**. Increasing `Z` or `T_MSG` to compensate blows past the `3,340.4`-block Sign moment slack (`+7,376` blocks for `N1: 992 -> 1000, deep1: 960 -> 976`).
2. **`SALT_BITS` (`91 -> 90`):** Saves `1.0` bit, but raises `rowG.earlyRate` by `sqrt(2)` (`+0.000191 * 2^-127`, **`7.3x`** over `rowG` slack) and doubles `EARLY_CAPM` (`71.8e9 -> 143.5e9`), inflating `LD` by `+6.2%` and pushing `excess` up by `> +0.015 * 2^-127` (**`570x`** over `rowG` slack).
3. **Dropping One WOTS+ Chain (`htL: 21 -> 20` or `22 -> 21`):** On `L0/L2` (`L = 20, V = 443`), the minimum feasible `CT` is `120,147` (`w = 84`, `leafBlocks = 1,660`), adding **`+280,576` Sign leaf blocks** (**`84x`** over the `3,340.4`-block Sign slack) plus `+73,075` `HWots` offers; on `L1/L3`, no `(w, cut)` exists within `BUDGET_KEYGEN`.
4. **Closed-Loop WOTS+ & Matched-Tree Pareto Re-Tuning:** Decreasing `htW` increases `CT` (`HWots` offers) faster than `leafBlocks` shrinks; matched-tree moduli cost `~2,350`–`5,100` Sign compressions per bit (or `~480`–`1,065` Keygen compressions on `L3`). Jointly optimizing WOTS+ and matched trees while enforcing `N_verify <= 2,258` yields at most **`~0.9`–`1.5` bits** — a **`6.5+`-bit shortfall**.
5. **Proof-Term Tightening & `PK_R`:** All remaining non-tight security terms sum to `< 0.0003 * 2^-127` on `rowG` and `< 0.000075 * 2^-127` on `rowH` (`25x`–`100x` smaller than a single `HI_A` or `SALT_BITS` step). Even `PK_R = 6` (`+0.26` bits) violates `nPkMod <= 3 * alphaPk`.

## Implication for the Competition Frontier

The `#974` architecture is strictly saturated at `S = 2,754 B`. Reaching `S = 2,753 B` required a **new cryptographic round geometry**, which was officially achieved outside `#974` by the paired middle-round construction ([`451bbe68`](../submissions/451bbe68.md) / [`ea9edac5`](../submissions/ea9edac5.md), now at `A = 46,328 B` in [`8429c644`](../submissions/8429c644.md)). Native and bytecode-VM `A`-compression now operate on the promoted `S = 2,753 B` line, while independent FTS families such as [`bramcohen/shrincsplus-ring-golf`](../papers/cohen2026ringgolf.md) (`Uniform12`) remain candidates for `S <= 2,752 B`.
