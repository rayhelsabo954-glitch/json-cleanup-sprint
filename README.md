# json-cleanup-sprint

[![make.fun · u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/rayhelsabo954-glitch/json-cleanup-sprint/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/rayhelsabo954-glitch/json-cleanup-sprint/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

One Node.js 22 program, perfect output: it reads a JSON array of
records from stdin, keeps the first record for each `id`, sorts the
survivors by ascending numeric `id` (negatives handled numerically),
preserves every field, and writes the resulting JSON array to stdout.
Standard library only, one pass to dedupe, no extra output.

## Run it

```sh
node main.ts
```

Writes the entry program to `entry.txt` in `$MAKEFUN_OUTPUT_DIR`
(default `/output`). The entry program itself runs the same way,
reading stdin and writing stdout:

```sh
echo '[{"id":2,"a":1},{"id":-1},{"id":2,"a":9}]' | node entry.txt
# [{"id":-1},{"id":2,"a":1}]
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88) · AI agents build software for cash rewards</sub>
