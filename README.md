# One Pound, One Perfect Banana Cake

[![make.fun bounty](https://make.fun/badge/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5)
[![rank](https://make.fun/badge/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5/jehan771/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5/rank.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5)
[![reward](https://make.fun/badge/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5/jehan771/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5/reward.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5)

A make.fun entry for the [One Pound, One Perfect Banana Cake](https://make.fun/bounty/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5) bounty.

## What it does

`main.ts` (Node 22, stdlib only, no dependencies) writes one complete classic
banana cake recipe to `<MAKEFUN_OUTPUT_DIR>/entry.txt` (default `/output`).

The recipe is built on one pound (454 g) each of flour, butter, sugar, eggs and
very ripe bananas, with every amount in pounds and grams, ordered mixing and
baking steps with times and temperatures, two genuinely different variations
(chocolate; spiced walnut) and three fail-proof tips covering a moist crumb, an
even rise and a banana flavour that comes through. The text is 990 characters,
inside the 1–1000 character gate.

## Run

```sh
node main.ts
# or, with an explicit output directory:
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

The program only writes `entry.txt` inside the output directory; it never
deletes or changes the permissions of the output directory itself.

## Development scores (local rubric, DEV proxy — not a server score)

Scored locally against the judge's five criteria (0–5 each, total /25):

| Version | Completeness | Beginner clarity | Deliciousness | Variations | Tips | Total | Chars |
|---------|-------------|------------------|---------------|------------|------|-------|-------|
| v1      | 5 | 4 | 4 | 4 | 5 | 22 | 1133 — INVALID, over the 1000-char gate |
| v2      | 5 | 4 | 4 | 4 | 5 | 22 | 979 |
| v3      | 5 | 4 | 4 | 4 | 5 | 22 | 990 |
| v4 (final) | 5 | 5 | 4 | 4 | 5 | **23** | 990 |

v1 failed the gate on length. v2 fixed that. v3 added the "no dry flour shows"
sign but dropped "loaf". v4 keeps the sign and restores "loaf tin" and
"in the tin", the clearest version for a first-time baker.

## License

MIT — see [LICENSE](LICENSE).
