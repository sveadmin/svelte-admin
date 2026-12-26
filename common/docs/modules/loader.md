---
type: reference
title: loader
description: Global loading-state store — task registration keys, hardcoded 200 ms grace period, dev-only reset.
package: common
module: loader
status: reviewed
---

# loader

Global loading-state store. Tasks register via `registerTask()` (returns a key);
`state` is true while any task is registered.

**Why use it directly** (maintainer, 2026-12-25): displaying the loading state
may not be in the same component as where the network activity originates — the
global store decouples the spinner from the fetch site. (When the fetch goes
through [api-fetch](api-fetch.md), task registration happens automatically.)

> Provenance: export list, behavior notes and example verified against source.
> Purpose and why: maintainer-confirmed.

## Public API

Import from `@sveadmin/common/loader` or the package root.

| Export | Kind | Notes |
|---|---|---|
| `loader` | singleton store | `LoaderStore` |
| `createLoader` | factory | `instantiate()`, exported under this alias |
| `LoaderData`, `LoaderStore` | types | from `types.ts` |

## Behavior notes (from source)

- `registerTask()` — sets `state = true` **immediately**, generates a random
  key, stores it in `keys`, returns the key. Also cancels any pending grace
  timeout.
- `unregisterTask(key)` — deletes the key; when the **last** key is gone,
  `state` turns false only after a **hardcoded 200 ms grace period**
  (`GRACE_PERIOD = 200` in `unregister-task.ts`). A new task registering within
  that window cancels the turn-off — this prevents spinner flicker between
  quick successive tasks.
- `LoaderData.grace` actually holds the **timeout handle**, not a configurable
  period (naming observation from source).
- `reset()` — clears keys and state; logs `Avoid using loader reset in
  production` (dev-only by design).

## Usage (maintainer-requested: spinner, manual registration, grace, reset)

```svelte
<!-- Spinner.svelte — anywhere in the app, decoupled from the fetch site -->
<script lang="ts">
  import {
    loader,
  } from '@sveadmin/common/loader'
</script>

{#if loader.state}
  <div class="spinner">Loading…</div>
{/if}
```

```ts
// manual task registration around async work that does not go through api-fetch
import {
  loader,
} from '@sveadmin/common/loader'

const key = loader.registerTask()
try {
  await someAsyncWork()
} finally {
  loader.unregisterTask(key)
}
// loader.state turns false 200 ms after the LAST task unregisters (grace
// period) — quick successive tasks do not flicker the spinner

// reset() — development only; the source logs a warning against production use
loader.reset()
```

## Gotchas

- **Stuck requests leave the loader hanging** (maintainer): if a network request
  never settles, its task is never unregistered and `state` stays true.
- Observed in source, **unconfirmed**: requests that *fail* via api-fetch also
  skip `unregisterTask` (the catch path returns early) — same hanging effect.
  Please confirm whether this is intended.
- `reset()` is dev-only by design (warns in source).

## See also

- [api-fetch](api-fetch.md) — registers loader tasks automatically
- [status](status.md) — companion global store
- [../code-style.md](../code-style.md) — store pattern conventions
