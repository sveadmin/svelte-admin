---
type: reference
title: router
description: Standalone client-side router store — an alternative to SvelteKit routing for backend-dictated permissions; named/regex routes, navigation, 404 handling.
package: common
module: router
status: reviewed
---

# router

Client-side router implemented as a store: routes registered by name (normal or
regex), navigation updates the current route/component, a built-in `Error404`
view handles unknown paths, and navigation controls history entries.

**Why a standalone router alongside SvelteKit** (maintainer, 2026-12-25): it is
an **alternative solution**. SvelteKit offers a lot of functionality, but this
router is needed when there are **heavy permissions dictated by a backend**,
which SvelteKit cannot process on the server side.

> Provenance: export list, behavior notes and example verified against source.
> Purpose and why: maintainer-provided.

## Public API

Import from `@sveadmin/common/router` or the package root.

| Export | Kind | Notes |
|---|---|---|
| `router` | singleton store | `RouterStore` |
| `RouterData`, `RouterStore`, `NamedRoute`, `RoutingParameters`, `AddRouteParameters`, `RegexRoute` | types | from `types.ts`; components typed as Svelte 5 `Component` |

Note: the `instantiate()` factory is **not** exported (singleton only).
Internal (not re-exported from the barrel): route helpers and the `Error404` view.

## Store shape (from `types.ts`)

`add({ route, component, name? })`, `get(route) => Component`,
`getNamedRoute({ name, namedParameters?, unnamedParameters? }) => string`,
`navigate(path, routingParameters?)`, `navigateFromLink(event, routingParameters?, callback?)`,
`routes` (getter over `RouterData`), `setCurrentRoute`, `setRoutingParameters`,
`setRequiresHistoryEntry`.

## Behavior notes (from source)

- **Placeholder syntax** (fixed set): `:module`, `:controller`, `:action`,
  `:namespace` → `([a-zA-Z0-9_\-]+)`; `:params` → catch-all; `:int` → `([0-9]+)`;
  `{name:regex}` → named capture group `(?<name>regex)`. Routes containing `:`
  or `{` are also registered as regex routes.
- **Named routes:** `add({ name })` stores the route pattern; `getNamedRoute`
  builds URLs by substituting the **curly `{name:…}` form only** (colon-style
  placeholders match but are not substituted). Returns `''` for unknown names.
- **navigate()** calls `setCurrentRoute` + `window.history.pushState`;
  **navigateFromLink()** is an `onclick` handler for `<a>` elements.

## Usage (maintainer-requested: add + render, named routes, placeholders, navigate)

```svelte
<script lang="ts">
  import {
    router,
  } from '@sveadmin/common/router'
  import Home from './Home.svelte'
  import User from './User.svelte'

  router.add({ route: '/', component: Home, name: 'home' })
  router.add({ route: '/user/{id:[0-9]+}', component: User, name: 'user' })
</script>

<!-- render the current route's component (Svelte 5 dynamic component) -->
{@const Current = router.routes.currentComponent}
<Current />
```

```ts
// named routes — curly {name:pattern} placeholders are substituted:
router.getNamedRoute({ name: 'user', namedParameters: { id: '42' } }) // '/user/42'

// navigate + history (browser only):
router.navigate('/user/42') // setCurrentRoute + window.history.pushState
```

```svelte
<!-- link clicks route through navigateFromLink -->
<a href="/user/42" onclick={router.navigateFromLink}>Open user 42</a>
```

## Gotchas (maintainer-confirmed)

- **SSR/browser-only:** `navigate`/`navigateFromLink` rely on `window.history`
  and DOM events — not SSR-safe.
- **Placeholder syntax is a fixed set** (`:module`, `:controller`, `:action`,
  `:params`, `:namespace`, `:int`, `{name:regex}`) — arbitrary placeholder
  names are not supported; and only the curly form builds URLs via
  `getNamedRoute` (observed in source).

## Known issues

- `view/error404.svelte` contains a `<sveamain>` element (suspected typo) and an
  `href` flagged by `svelte/no-navigation-without-resolve`.
- `view/error404.svelte.d.ts` is hand-written with legacy Svelte 4
  `SvelteComponent` typing; `view/index.ts` imports without the `.js` extension.

## See also

- [screen](screen.md) — screen/component display store
- [../code-style.md](../code-style.md) — style conventions
