# JSON Cleanup Sprint

[![make.fun](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/c/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/funtoons/json-cleanup-20261217-v2/rank.svg)](https://make.fun/c/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/funtoons/json-cleanup-20261217-v2/reward.svg)](https://make.fun/c/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

Entry for the [make.fun JSON Cleanup Sprint](https://make.fun/c/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88):
`main.ts` writes a short Node.js 22 program to `/output/entry.txt`. That
program reads a JSON array of objects from stdin, keeps the first record
for each `id` in one Map pass, sorts survivors by ascending numeric id
(negatives and large safe integers included), and writes the resulting
JSON array to stdout with every field preserved.

Run it with:

```sh
node main.ts
```
