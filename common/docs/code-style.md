---
type: concept
title: Code style guide
description: Hand-controlled formatting conventions for @sveadmin/common — binding rules for new code, style decisions (2026-12-25), known inconsistencies, and guidance for AI agents.
package: common
status: reviewed
---

# Code style guide

Audience: human contributors **and AI coding agents**. If you are an agent, read this
before editing any file in this package, and prefer minimal diffs that match the
surrounding file. The **Style decisions** section (2026-12-25) is binding for new code.

## Philosophy

- **No Prettier in this repo — deliberate decision (2026-12-25).** Formatters collapse
  one-specifier-per-line imports and impose width-based opinions; this project keeps
  formatting hand-controlled. Do not install, configure, or run any formatter.
- **ESLint enforces logic only.** `eslint.config.js` (in `common/` and `element/`)
  enables recommended logic rules (`js.recommended`, `tseslint.recommended`,
  `svelte flat/recommended`) plus `no-explicit-any`/`no-console` as warnings.
  **No stylistic rules are enabled** — quotes, semicolons, indentation and line
  breaks are conventions, not lint errors.
- **Match the file you are editing.** Several files still carry pre-decision style
  (see "Known inconsistencies"). When editing such a file, keep its dominant variant
  for untouched lines, follow the decisions for lines you write, and mention the
  choice in your change description. Never reformat a whole file without asking.

## Conventions (binding for new code)

1. **Strings:** single quotes.
2. **Semicolons:** none at statement level; **type members in `types.ts` use `;`**
   (decision 2026-12-25).
3. **Indentation:** 2 spaces, no tabs.
4. **Filenames:** kebab-case (`parse-utc-date.ts`). Files using Svelte 5 runes carry
   the `.svelte.ts` suffix (`store.svelte.ts`). Tests live in a `test/` directory as
   `*.test.ts` — or `*.svelte.test.ts` **when the test file itself uses runes**
   (decision 2026-12-25).
5. **Imports:**
   - Relative imports carry the `.js` extension: `from './types.js'`.
   - Type-only imports use separate `import type { … } from '…'` blocks.
   - Multi-specifier imports are written **one specifier per line**:
     ```ts
     import {
       status as defaultStatus,
       STATUS_TYPE_ERROR,
     } from '../status/index.js'
     ```
     When adding a specifier to an existing multi-line import, add a line — do not
     join the import onto one line.
6. **Exported functions:** `function` declarations are preferred over arrow-function
   constants (the large majority of exports use declarations).
7. **Constants:** SCREAMING_SNAKE_CASE (`METHOD_GET`, `STATUS_TYPE_ERROR`,
   `LOCALE_ENGLISH_UNITED_KINGDOM`, `CACHE_NO_CACHE`).
8. **Functions and variables:** camelCase.
9. **Spacing:** no space before parens or return-type colons — `foo()`, `(): T`
   (decision 2026-12-25; `validator/rules/*` and some older files still use the
   spaced variant — legacy, do not copy).

## Naming patterns

- **Action factories:** `prepare*` (`prepareAdd`, `prepareNavigate`,
  `prepareRegisterTask`). They take the store as first argument and return the
  action closure. Actions live in `action/` and are wired into the store in
  `store.svelte.ts`.
- **Validator rules:** `*Validator` (`requiredValidator`, `emailValidator`).
- **Stores:** `store.svelte.ts` exports a singleton (`loader`, `status`, `router`,
  `i18n`, `screen`, `externalData`) plus an `instantiate()` factory. **Every module
  exports the factory as `instantiate` under that exact name** (decision
  2026-12-25 — the singleton is just a default that may not fit all use cases).
  Older module-specific aliases (`createTranslationStore`, `createLoader`,
  `setupScreens`) are pending alignment.
- **Module layout:** `index.ts` barrel at the module root; `action/`, `helper/`,
  `middleware/`, `types.ts`, `store.svelte.ts`, `test/` as needed.

## Store pattern (Svelte 5)

- Reactive state lives in `.svelte.ts` files and uses `$state`.
- Stores expose getters/setters over the raw state plus prepared actions; a
  singleton is exported next to the factory:
  ```ts
  export function instantiate(): LoaderStore { … }
  export const loader = instantiate()
  ```
- Legacy Svelte 4 `writable`/`readable` stores are not used in new code (dead
  legacy files exist — see known inconsistencies).

## Tooling

- Lint: `pnpm lint` from the workspace root (runs `eslint .` in each package), or
  `pnpm lint` inside `common/`.
- Test: `pnpm test` inside `common/` (vitest). Note: on Node < 22.22 most test
  files fail at worker startup (undici 8 incompatibility) — upgrade Node first.
- There is intentionally **no `format` script**.

## Style decisions (decided with maintainer 2026-12-25)

Binding for new code; existing files are aligned gradually (see pending list):

1. **Spacing:** no spaces — `foo()`, `(): T`.
2. **Type-member separators:** semicolons everywhere in `types.ts`.
3. **Test naming:** `*.test.ts`; `*.svelte.test.ts` when the test file itself uses
   runes.
4. **Factory exports:** every module exports `instantiate` under that exact name;
   the singleton remains a convenience default. Existing aliases
   (`createTranslationStore`, `createLoader`, `setupScreens`) pending alignment.
5. **Quote normalization:** data-table/copied files are **not** exempt —
   `i18n/locales.ts` and the DOM-type block in `api-fetch/types.ts` are to be
   normalized to single quotes (pending).

**Code alignment pending** (decisions apply to new code; these existing files still
carry the old style): `validator/rules/*` paren spacing; colon spacing in
`status`/`window-scroll`/`api-fetch`; 4-space indent in `api-fetch/index.ts`,
`noop/index.ts`, `i18n/config.ts`; mixed type separators in several `types.ts`;
`store.test.ts` files that use runes; factory aliases; `locales.ts` + DOM-type
quotes; `en_GB.ts` filename; trailing whitespace in ~18 files; missing EOF
newlines (repo-wide).

## Known inconsistencies (found in review 2026-12-25)

These exist in the codebase today. Where a decision exists (above), it applies to
**new** code; existing files are aligned gradually — **do not mass-fix without
asking**, and do not copy these variants into new code:

- `validator/rules/*` writes spaces inside parens:
  `greaterThanValidator (data: ComparisonValidatorData )` (decision 1 covers new code).
- Return-type colon spacing mixed in older files: `instantiate() : StatusStore`
  (status) vs `instantiate(): LoaderStore` (loader) (decision 1).
- 4-space indent in `api-fetch/index.ts`, `noop/index.ts`, `i18n/config.ts`.
- Double quotes in `i18n/locales.ts` (column-aligned data table) and
  `api-fetch/types.ts` lines 85–89 (copied from TS DOM lib) (decision 5: normalize).
- Type-member separators mixed `;` vs `,` in older `types.ts` files (decision 2).
- Inline `type` specifiers inside value imports (`api-fetch/fetch.ts`) vs the
  dominant separate `import type` blocks.
- Test naming mixed in older files: `store.test.ts` vs `*.svelte.test.ts`
  (decision 3).
- `validator/translation/en_GB.ts` is snake_case among kebab-case files.
- Factory export aliases mixed (decision 4): `createTranslationStore`,
  `createLoader`, `setupScreens` vs private `instantiate` (router, status,
  external-data).
- `rune/` is third-party-derived code (credited in file headers to Jonathan
  Gamble) and keeps its upstream style, including semicolons. Module is
  **experimental** (see docs/modules/rune.md).
- `screen/store.ts` is a dead legacy Svelte 4 store — nothing imports it;
  deletion candidate. `screen` module is **experimental** (see docs/modules/screen.md).
- `router/view/error404.svelte.d.ts` is hand-written and uses the legacy Svelte 4
  `SvelteComponent` class typing; `error404.svelte` contains a `<sveamain>`
  element (suspected typo) and an `href` flagged by
  `svelte/no-navigation-without-resolve`.
- `validator/field-validator.svelte.ts` is class-based self-described test code
  (console.log leftover); `passthroughValidator` uses legacy `svelte/store`
  `readable` (see docs/modules/validator.md known issues).
- `status/action/add.ts` imports `page` from `$app/state` — SvelteKit dependency
  inside `common` (see docs/modules/status.md).
- Most files lack a trailing newline at EOF (repo-wide pattern); trailing
  whitespace exists in ~18 files.

## Guidance for AI agents

- Read this guide and the target file before editing; the **Style decisions**
  section is binding for new code.
- Never run a repo-wide formatter; none exists and none should be installed.
- Prefer minimal diffs. When adding an import specifier to a multi-line import,
  add one line.
- New files: follow the "Conventions" section exactly.
- If you believe a convention itself should change, propose it — do not apply it
  unilaterally across files.
