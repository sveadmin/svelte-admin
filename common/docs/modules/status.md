---
type: reference
title: status
description: Global status message store — notifications and errors with types, auto-assigned ids, and dismiss marking.
package: common
module: status
status: reviewed
---

# status

Global store for status messages (notifications, errors) — framing confirmed by
maintainer (2026-12-25). Messages carry an optional type (`normal`/`error`),
detail, route and timestamp, and can be dismissed by id.

Verified integrations (from source): [api-fetch](api-fetch.md) reports failed
requests here by default (`{ message, type: STATUS_TYPE_ERROR }`), and
[json-api](json-api.md) reports JSON:API `errors` arrays here.

> Provenance: export list, behavior notes and example verified against source.
> Purpose framing: maintainer-confirmed.

## Public API

Import from `@sveadmin/common/status` or the package root.

| Export | Kind | Notes |
|---|---|---|
| `status` | singleton store | `StatusStore` |
| `STATUS_TYPE_NORMAL`, `STATUS_TYPE_ERROR` | constants | message type strings |
| `STATUS_ALLOWED_TYPES` | constant | allowed type list |
| `StatusData`, `StatusMessage`, `StatusStore`, `Detail` | types | from `types.ts` |

Note: the `instantiate()` factory is **not** exported (singleton only).

## Behavior notes (from source)

- `add(parameters: StatusMessage | string)` — a plain string is shorthand for
  `{ message }`. The store **auto-fills**: `route` (current page pathname via
  SvelteKit's `$app/state`, fallback `'SERVER'`), `type` (default `normal`),
  `dismissed: false`, **`id` (auto-assigned as `messages.length` — positional,
  not caller-provided)**, `time: new Date()`. Messages are **unshifted**
  (newest first).
- `dismiss(id)` — finds the message by id and sets `dismissed = true`.
  **It does not remove the message** — rendering must filter on `dismissed`.
- **Framework dependency (observed):** `action/add.ts` imports `page` from
  `'$app/state'` — this module requires SvelteKit, unlike the rest of `common`.

## Usage (maintainer-requested: add + render, dismiss, error integration, types)

```svelte
<script lang="ts">
  import {
    status,
    STATUS_TYPE_ERROR,
  } from '@sveadmin/common/status'

  // add — string shorthand or full message; type defaults to 'normal'
  status.add('Saved successfully')
  status.add({ message: 'Save failed', type: STATUS_TYPE_ERROR })
</script>

<!-- render — filter dismissed; newest first -->
{#each status.messages as message (message.id)}
  {#if !message.dismissed}
    <p class={message.type}>{message.message} — {message.route}</p>
    <button onclick={() => status.dismiss(message.id)}>Dismiss</button>
  {/if}
{/each}
```

```ts
// error reporting integration — no manual add() needed:
// api-fetch reports failed requests here automatically (default status store),
// and json-api reports JSON:API errors arrays here (one message per error).
```

## Gotchas

- None known to the maintainer (2026-12-25).
- Observed in source (facts, not maintainer gotchas): ids are auto-assigned
  positionally; `dismiss` marks rather than removes; `add` depends on SvelteKit
  (`$app/state`).

## See also

- [api-fetch](api-fetch.md), [json-api](json-api.md) — report errors here
- [loader](loader.md) — companion global store
- [../code-style.md](../code-style.md) — store pattern conventions
