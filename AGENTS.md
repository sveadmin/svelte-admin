# AGENTS.md — sveadmin workspace

Instructions for AI coding agents working in this repository. Human
contributors: the same rules apply.

## Repo map

- `common/` — `@sveadmin/common`: shared logic (stores, router, i18n, validator,
  api-fetch, json-api, loader, status, screen, rune, noop, window-scroll).
  **Docs: `common/docs/`** — an OKF (Open Knowledge Format) bundle; start at
  `common/docs/index.md`.
- `element/` — `@sveadmin/element`: UI building blocks (docs not yet scaffolded).
- `table/` — `@sveadmin/table`: legacy stack, currently **not** in the pnpm
  workspace.
- `graph/` — `@sveadmin/graph`: sources not present in this repo.
- `__dev/` — dev playground.

## Commands

- `pnpm lint` (root, runs per package) or `pnpm lint` inside `common/` /
  `element/` — ESLint, **logic rules only**.
- `pnpm test` inside a package — vitest. Caveat: on Node < 22.22 most `common`
  test files fail at worker startup (undici 8 incompatibility); upgrade Node
  (nvm) before trusting test results.
- `pnpm -r build` — build all workspace packages.

## Code style — read before editing

- **Guide: `common/docs/code-style.md`.** Summary of the load-bearing rules:
  single quotes; no statement-level semicolons; 2-space indent; kebab-case
  filenames (`.svelte.ts` suffix for rune files); relative imports carry the
  `.js` extension; type-only imports in separate `import type` blocks;
  **multi-specifier imports are one specifier per line**; exported functions use
  `function` declarations; constants are SCREAMING_SNAKE_CASE; action factories
  are `prepare*`.
- **No Prettier in this repo — deliberate decision.** Do not install, configure
  or run any formatter. Do not reformat files wholesale; match the surrounding
  file's style and keep diffs minimal. Several files mix style variants — the
  guide lists them under "Known inconsistencies"; do not copy those variants
  into new code and do not mass-fix them without asking.
- ESLint configs (`common/eslint.config.js`, `element/eslint.config.js`)
  deliberately enable no stylistic rules.

## Current state / known issues (2026-12-25)

- `common` style review findings: `common/docs/code-style.md` ("Known
  inconsistencies" and "Open decisions" sections).
- `common/src/lib/screen/store.ts` is dead legacy Svelte 4 code (deletion
  candidate).
- `common/src/lib/router/view/error404.svelte`: `<sveamain>` element (suspected
  typo) and an `href` flagged by `svelte/no-navigation-without-resolve`.
- pnpm v12 ignores the root package.json `pnpm.overrides` field — the Svelte /
  SvelteKit version pins are currently not applied (migration to
  `pnpm-workspace.yaml` pending).
- ESLint currently reports ~275 pre-existing logic findings in `common/src`
  (mostly `prefer-const`, `no-explicit-any` warnings, unused vars) — not yet
  triaged.

## Documentation

- `common/docs/` is an OKF knowledge bundle: every non-reserved `.md` file has
  YAML frontmatter with a `type` field; `index.md` files are directory listings.
- Module intents were filled with the maintainer (2026-12-25): purposes, whys
  and usage examples are confirmed. `rune` and `screen` are **experimental**;
  `validator` has a refactoring note (separate definitions from results).
- Style decisions (2026-12-25, in `common/docs/code-style.md`) are binding for
  new code: no-space paren/colon spacing, semicolon type members,
  `*.svelte.test.ts` for rune-using tests, `instantiate` exported from every
  module, single-quote normalization pending.
- When adding a module or changing a public API, update the matching file in
  `common/docs/modules/` and `common/docs/manifest.json`.
