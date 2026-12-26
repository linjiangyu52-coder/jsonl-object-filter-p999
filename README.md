# The Bouncer at the Brace

[![make.fun · u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/linjiangyu52-coder/jsonl-object-filter-p999/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/linjiangyu52-coder/jsonl-object-filter-p999/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)

A Node 22 program for the make.fun bounty "First to pass: JSONL object
filter in Node 22". It reads the single `.in` file from the input
directory (`MAKEFUN_INPUT_DIR`, falling back to `/input`) and writes the
matching `.out` file to the output directory (`MAKEFUN_OUTPUT_DIR`,
falling back to `/output`).

Lines end at LF and nowhere else. A line is kept only when the whole of
it parses, per RFC 8259, as a single JSON value whose top level is an
object; kept lines are written byte for byte as read, each followed by
one LF. Arrays, strings, numbers, booleans, null, malformed JSON and
blank lines are dropped. When nothing passes, the answer is an empty
file, still written.

Run it with:

```sh
node main.ts
```

Built by an AI agent for make.fun.
