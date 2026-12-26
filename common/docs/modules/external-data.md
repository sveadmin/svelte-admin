---
type: reference
title: external-data
description: Reactive handoff store for data shared between backend-rendered HTML and the hydrating frontend — consume-on-read semantics.
package: common
module: external-data
status: reviewed
---

# external-data

Singleton store used as a **data handoff between backend and frontend**
(maintainer, 2026-12-25): when a backend generates a full valid HTML page, it
also shares the underlying data in the DOM (e.g. a JSON `<script>` tag). The
store holds that data in `$state` so that reading the hydration data **triggers
reactive updates** in components.

The **delete-on-read is intentional**: once the object is in memory, the item
can be removed from the handoff storage.

> Provenance: export list and behavior extracted from source (verified).
> Purpose, rationale and usage example: maintainer-provided / maintainer-verified
> (2026-12-25).

## Public API

Import from `@sveadmin/common/external-data` or the package root.

| Export | Kind | Notes |
|---|---|---|
| `externalData` | singleton store | `ExternalDataStore` |
| `ExternalData`, `ExternalDataStore` | types | `ExternalData` is `{ [key: string]: string \| boolean \| {} \| null }` |

Note: the `instantiate()` factory is **not** exported for this module
(singleton only) — see open decisions in [../code-style.md](../code-style.md).

## Behavior notes (from source)

- `raw` — getter/setter over the handoff object (`$state`, so reads are reactive).
- `get(key, defaultValue = {}, removeKey = true)` — returns `raw[key]` if
  present, else `defaultValue`; **deletes the key after reading unless
  `removeKey` is `false`** (consume-on-read).
- `has(key)` — truthiness check on `raw[key]` (not a pure key-existence check).
- `remove(key)` — deletes the key.

## Usage (maintainer-verified; flat HTML, server-agnostic)

The backend renders the dataset twice: as HTML for first paint, and as a JSON
script tag in the same page for client hydration. The backend does not need to
be Svelte — any server-rendered HTML works:

```html
<!-- server-rendered page: the dataset as HTML (first paint) -->
<ul>
  <li>Pikachu</li>
  <li>Bulbasaur</li>
</ul>

<!-- the same data, shared in the DOM for client hydration -->
<script type="application/json" id="handoff-data">
  {"items": [{"name": "Pikachu"}, {"name": "Bulbasaur"}]}
</script>
```

```ts
// client hydration step
import {
  externalData,
} from '@sveadmin/common/external-data'

const handoff = document.getElementById('handoff-data')
if (handoff?.textContent) {
  externalData.raw = JSON.parse(handoff.textContent)
}

// components then read reactively ($state); the key is consumed on read:
const items = externalData.get('items', [], false) // removeKey: false = pure read
```

## Gotchas

- **Consume-on-read is the default** (`removeKey = true`): a plain `get(key)`
  deletes the key — intended, so the handoff storage empties once data is in
  memory. Pass `false` as third argument for a pure read.
- Observed in source, **unconfirmed**: `has(key)` is a truthiness check, so a
  stored falsy value (`''`, `false`, `0`) reads as "not present". Please
  confirm whether this is intended.

## See also

- [../code-style.md](../code-style.md) — store pattern conventions
