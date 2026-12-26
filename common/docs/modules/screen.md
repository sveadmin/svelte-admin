---
type: reference
title: screen
description: EXPERIMENTAL — screen/layout store mapping screen types to components with fallback chains; multiple views of one component based on purpose.
package: common
module: screen
status: experimental
---

# screen — EXPERIMENTAL

> **Experimental** (maintainer, 2026-12-25): in some cases component behaviour
> may be influenced by **where it is displayed** — standard reactivity is not
> enough. The aim is to be able to provide **multiple views within a single
> component based on purpose**. No usage examples yet; gotchas intentionally
> skipped for now. Treat as experimental in new code.

Store managing which component is displayed for each screen type, with
configurable fallback types. Screens and fallbacks are plain objects keyed by
screen type; built-in constants exist (`SCREEN_TYPE_MODAL`, `SCREEN_TYPE_STATUS`,
`SCREEN_TYPE_TABLE_MODAL`) but `ScreenType` accepts any string.

> Provenance: API and behavior notes extracted from source (verified). Purpose
> and why: maintainer-provided.

## Public API

Import from the package root only — **no subpath export** for this module.

| Export | Kind | Notes |
|---|---|---|
| `screen` | singleton store | `ScreenStore` |
| `setupScreens` | factory | `instantiate(parameters?: ScreenStoreConstructor)`, exported under this alias |
| `SCREEN_TYPE_MODAL`, `SCREEN_TYPE_STATUS`, `SCREEN_TYPE_TABLE_MODAL`, `SCREEN_TYPES` | constants | built-in screen types |
| `Screen`, `ScreenData`, `ScreenStore`, `ScreenStoreConstructor`, `ScreenType`, `DisplayComponent` | types | `DisplayComponent = { component, id?, listeners?, parameters? }` |

## Store shape (from `types.ts`)

- `screens` / `fallbacks` — getters over `ScreenData`
- `addComponent(type, parameters)` — push a `DisplayComponent`
- `setComponent(type, parameters?)` — replace the components list
- `clearComponent(type, index?)`
- `setFallbackType(type, fallbackType)`
- `setType(type, screen)`

Behavior note (from source): `addComponent`/`setComponent` resolve the target
through the **fallback chain** (`findVisibleType`) before writing.

## Usage

No examples yet (maintainer). Status: experimental — see the banner above.

## Known issues

- `store.ts` (next to `store.svelte.ts`) is a **dead legacy Svelte 4 store**
  using `writable` — nothing imports it; deletion candidate. See
  [../code-style.md](../code-style.md).

## See also

- [router](router.md) — often paired for page-level routing
- [../code-style.md](../code-style.md) — store pattern conventions
