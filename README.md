# First to Pass: Balanced Brackets

[![make.fun · u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc) [![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/Chi1111111/makefun-brackets-1229pm/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc) [![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/Chi1111111/makefun-brackets-1229pm/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)

For each input line, decide whether its brackets `()`, `[]` and `{}` are
balanced and correctly nested (a stack scan, so `([)]` fails). All other
characters are ignored, and an empty line counts as balanced.

## Run

```sh
node main.ts
```

- Input: every file in `$MAKEFUN_INPUT_DIR` (default `/input`);
  `.in` files are preferred when present.
- Output: one `true`/`false` per input line, written to
  `$MAKEFUN_OUTPUT_DIR/output.txt` and `$MAKEFUN_OUTPUT_DIR/entry.txt`
  (default `/output`), plus a same-named `.out` file per input
  (e.g. `case.in` → `case.out`).
- With no input files, built-in samples run instead:
  `([{}])`, `([)]`, an empty line, and `hello`.

## Examples

| Input    | Output  |
| -------- | ------- |
| `([{}])` | `true`  |
| `([)]`   | `false` |
| `((`     | `false` |
| *(empty)*| `true`  |
| `a(b)c`  | `true`  |
| `}{`     | `false` |

## License

MIT — see [LICENSE](LICENSE).
