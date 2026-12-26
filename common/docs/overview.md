---
type: concept
title: Overview
description: What @sveadmin/common is, its twelve modules, how to import them, and its Svelte 5 requirements. Module intents confirmed with maintainer 2026-12-25.
package: common
status: reviewed
---

# @sveadmin/common — overview

Shared logic for Svelte 5 admin UIs: reactive stores, a client-side router, i18n,
a validation framework, and a configurable fetch layer. Version 0.6.0, license
BSD-3-Clause, peer dependency `svelte ^5.59.2`. Package source lives in
`common/src/lib/`; each module has an `index.ts` barrel.

> Status: **intent-filled (2026-12-25)** — module purposes, whys and usage
> examples confirmed with the maintainer. `rune` and `screen` are **experimental**;
> `validator` carries a refactoring note. Import paths and export lists extracted
> from `package.json` and the module barrels (verified).

## Module map

| Module | Purpose (maintainer-confirmed) | Store? |
|---|---|---|
| [api-fetch](modules/api-fetch.md) | Loader-aware fetch wrapper with middleware pipeline — use when network-activity feedback matters | no |
| [external-data](modules/external-data.md) | Backend→frontend data handoff store (SSR hydration, consume-on-read) | yes |
| [i18n](modules/i18n.md) | Translation store for namespace JSON lists — dot-path keys, `${var}` interpolation, manual locale | yes |
| [json-api](modules/json-api.md) | JSON:API (jsonapi.org) client on api-fetch — only for compatible backends | no |
| [loader](modules/loader.md) | Global loading state, 200 ms grace period; spinner decoupled from fetch site | yes |
| [noop](modules/noop.md) | Default/placeholder callbacks | no |
| [router](modules/router.md) | Standalone client-side router — alternative to SvelteKit for backend-dictated permissions | yes |
| [rune](modules/rune.md) | ⚠️ **EXPERIMENTAL** — shareable `$state` wrappers (Svelte 4-era concept) | no |
| [screen](modules/screen.md) | ⚠️ **EXPERIMENTAL** — screen-type→component store with fallback chains | yes |
| [status](modules/status.md) | Global status messages; error reports from api-fetch/json-api; SvelteKit-dependent | yes |
| [validator](modules/validator.md) | Field validation for input clusters; ⚠️ needs refactoring (definitions/results coupling) | yes |
| [window-scroll](modules/window-scroll.md) | Scroll position restoration helper | no |

## Import paths

Subpath exports (from `package.json` `exports`): `@sveadmin/common`,
`@sveadmin/common/api-fetch`, `/external-data`, `/i18n`, `/json-api`, `/loader`,
`/noop`, `/router`, `/status`, `/validator`.

`rune`, `screen` and `window-scroll` have **no subpath export** — import them from
the package root (`@sveadmin/common`), which re-exports every module via
`src/lib/main.ts`.

```ts
import { loader } from '@sveadmin/common/loader'
import { rune } from '@sveadmin/common' // root only
```

## Requirements and conventions

- Svelte 5 runes (`$state` in `.svelte.ts` files); no legacy `writable` stores in
  new code. Note: `status/action/add.ts` imports `$app/state` (SvelteKit).
- Formatting conventions for contributors and AI agents:
  [code-style.md](code-style.md) — **read before editing**; the Style decisions
  section (2026-12-25) is binding for new code.
- Tooling: ESLint flat config (logic rules only), vitest. No Prettier (deliberate).

## See also

- [code-style.md](code-style.md) — style conventions, decisions, known inconsistencies
- [manifest.json](manifest.json) — machine-readable bundle index
