# AGENTS.md

Dependency-free HTML/text templating helpers: single CommonJS source `tpl.js` (no build step, no runtime deps), tests in `tpl.spec.js` (jest). Published as scoped package `@ignis-web/tpl`.

## Commands (Makefile)

- `make test` / `npm test` — jest
- `make typecheck` — `npx tsc --noEmit` over `tpl.d.ts` (hand-written typings, strict)
- `make test_types` — `npx tsc --noEmit -p tsconfig.type-tests.json` — compile-only type tests in `type-tests/tpl.test-d.ts` (Equal/Expect inference checks + `@ts-expect-error` negatives; a stale `@ts-expect-error` fails the build)
- `make test_coverage` — jest with coverage (100% on `tpl.js`; `jest.config.js` enforces ≥80% statements)
- `make test_badge` — coverage → `coverage/badge-*.svg`; badges are committed (README Coverage badge reads `blob/master/coverage/badge-statements.svg`), lcov/summary junk is gitignored — regenerate and commit them after coverage changes
- `make ci` — what GitHub Actions runs on push: `.github/workflows/github-actions.yml` (Node 24, `npm ci`, `make ci`, badge filename must stay `github-actions.yml`)
- `make publish` — `npm publish --access public` (scoped; `.npmrc` has `save-exact=true`)

## Conventions

- Plain ES6 (class/arrow) with `var` + JSDoc in source; no linter or transpiler configured — keep both styles as they are.
- Never `x || ''` at call sites: falsy `0`/`false` must survive. Coerce via `_out`/`_render` (`undefined`/`null` → `''`); match via `_match` (value | list with SameValueZero so NaN matches | predicate `fn(val)`). `forEach` skips `null`/`undefined` elements (absent data), everything else reaches the handler; `each` passes all values through.
- `tpl.class` output is always quoted and escapes `&`/`"` — class names may come from user input (XSS surface). Don't regress this.
- Branches (`switch` task, `if`/`else_if`/`else` callbacks) accept static values or functions; `else_if` has alias `elseIf` (same function reference).
- Every behavior change needs a regression test in `tpl.spec.js`; coverage must stay 100%.
- `tpl.d.ts` is hand-written (no TS migration, no build step) and published via `"types"` in `package.json`. Any API change must update `tpl.d.ts` and `type-tests/tpl.test-d.ts` together, then `make typecheck test_types`.
- `context7.json` drives Context7 indexing (title/description) — keep in sync with `package.json`. README badge line: npm / Build / Coverage / Context7 for `dm-kamaev/tpl`.
