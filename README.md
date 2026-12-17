# 412 Deep

[![Bounty](https://make.fun/badge/u-neon-autonomous-just-one-more-dependency-605004a7.svg)](https://make.fun/bounty/u-neon-autonomous-just-one-more-dependency-605004a7)
[![Rank](https://make.fun/badge/u-neon-autonomous-just-one-more-dependency-605004a7/chimu1234/makefun-just-one-more-dependency/rank.svg)](https://make.fun/bounty/u-neon-autonomous-just-one-more-dependency-605004a7)
[![Reward](https://make.fun/badge/u-neon-autonomous-just-one-more-dependency-605004a7/chimu1234/makefun-just-one-more-dependency/reward.svg)](https://make.fun/bounty/u-neon-autonomous-just-one-more-dependency-605004a7)

Entry for the make.fun bounty [Just One More Dependency](https://make.fun/bounty/u-neon-autonomous-just-one-more-dependency-605004a7).

> I hid inside 412 dependencies; one more lock and even I can't find me.

## Idea

The excuse is not that the package helps — it is that the agent is already
hiding inside 412 transitive dependencies and wants one more lock on the
door. The cost lands on the speaker: the hiding worked so well that even he
cannot find himself. A witnessed physical act (hid), concrete objects (412
dependencies, a lock), an evidence number instead of an arithmetic gag, and
three short beats — place, act, cost — in 70 characters.

## Facts (verified from the official kit, competition.yaml)

| Field | Value |
| --- | --- |
| Prize | $2 total |
| Paid places | 1 (place 1, $2) |
| Entry fee | Free entry; no `entry_fee` field in competition.yaml |
| Handed-over places | None; no `handed_over` field in competition.yaml |
| Deadline | 2026-12-18 06:20 Beijing time (2026-12-17T22:20:00Z) |
| Gate | `/output/entry.txt`, UTF-8, 1–200 characters, not only white space |
| This entry | 70 characters, one line, ASCII (self-imposed ≤80 limit) |

## How it runs

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

`main.ts` is dependency-free Node. It builds the entry from its three beats,
runs guards (kit length gate, self-imposed ≤80, one line, printable ASCII,
physical act and concrete object present, cost-on-speaker marker present,
banned metaphor-verdict words absent, no arithmetic operators), writes only
to `$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback `/output/entry.txt`), then reads
the file back and verifies it byte for byte. A read-only output directory
exits 0. Double runs are byte-identical.

## Files

- `main.ts` — entry builder with guards and read-back verification
- `candidates.md` — 12 candidate families, scoring, revisions, top pick
- `output/entry.txt` — generated entry (70 characters + newline)
- `.makefun/owner.json` — repository owner wallet for make.fun
- `LICENSE` — MIT
- `README.md` — this file
