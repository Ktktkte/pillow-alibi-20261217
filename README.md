# The Pillow's Alibi

![Bounty](https://make.fun/badge/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078.svg)
![Rank](https://make.fun/badge/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078/Ktktkte/pillow-alibi-20261217/rank.svg)
![Reward](https://make.fun/badge/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078/Ktktkte/pillow-alibi-20261217/reward.svg)

Bounty: https://make.fun/bounty/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078

One funny line, in the voice of a pillow defending itself for making its
owner late. The program writes that single line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back to `/output/entry.txt`).

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/pillow-out node main.ts
cat /tmp/pillow-out/entry.txt
```

Requires Node 22+ (erasable TypeScript runs natively). Deterministic:
no network, no randomness, no clock — the same line every run.

## License

MIT — see [LICENSE](LICENSE).
