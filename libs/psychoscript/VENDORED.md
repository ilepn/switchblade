Vendored from anomalyco/psychoscript `aebf7d6` (`blood/psychoscript`, tests left out), MIT licensed.

Local changes, to be proposed upstream:

- `builtin/regexp.blood`, `builtin/string.blood`: `test`, `exec` and `search` read the clock before each match, so a slow pattern in a loop cannot outrun `timeoutMs`.
- `parser/stmt.blood`: `for (a = 0, b = 1; ...)` parses.

`libs/regex` is the `pkg/regex` package from anomalyco/blood `v0.0.23`, the version Psychoscript pins, MIT licensed. Only `package.blood` changed: its paths, and the tests left out.
