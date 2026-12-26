---
type: reference
title: json-api
description: Wrapper for consuming JSON:API (jsonapi.org) style requests — CRUD helpers, payload conversion, URL helpers, built on api-fetch.
package: common
module: json-api
status: reviewed
---

# json-api

Wrapper to **consume JSON:API-style requests** ([jsonapi.org](https://jsonapi.org/))
(maintainer, 2026-12-25). `prepareJsonApi(parameters)` appends `jsonEncodeBody`
(request) and `emptyBody`/`parseJson` (response) middlewares to an api-fetch
client, then returns `get`/`post`/`patch`/`put`/`delete` convenience methods
plus the raw `fetch`.

**Why use it instead of plain api-fetch** (maintainer): when the backend speaks
JSON:API. **If the API is not compatible with jsonapi.org, do not use this
module** — use [api-fetch](api-fetch.md) directly.

> Provenance: export list, behavior notes and example verified against source.
> Purpose and why: maintainer-provided.

## Public API

Import from `@sveadmin/common/json-api` or the package root.

| Export | Kind | Notes |
|---|---|---|
| `prepareJsonApi` | factory | `(parameters: ApiFetchConstructor) => Api` |
| `constructRelativeUrl` | helper | `(base: string, queryParams?: {[key: string]: any}) => string` |
| `convertToJsonApi` | helper | `(data, type, id?) => JsonApi` — builds `{ data: { id, type, attributes } }` |
| `encodeUriParam` | helper | query-param encoder (reducer) |
| `jsonEncodeBody` | middleware | JSON-stringifies the request body |
| `emptyBody` | middleware | handles 204 responses (`final`, empty text) |
| `parseJson` | middleware | parses JSON responses onto `.data`; reports `errors` arrays to the status store |
| `Api`, `JsonApi`, `JsonApiData` | types | from `types.ts` |

## Behavior notes (from source)

- **CRUD helpers** preset the HTTP method; parsed JSON lands on
  `parsedResponse.data` (set by `parseJson` when the content-type contains
  `json`).
- **JSON:API errors:** a response body with an `errors` array is reported to the
  global `status` store — one message per error, `message: id (code)`,
  `detail: error`, type `error`.
- **convertToJsonApi:** `id` defaults to `data.id` (or pass a string, or a
  function `(data) => string`); `attributes` spreads **all** passed fields,
  including `id`.
- **Query encoding** (`constructRelativeUrl`/`encodeUriParam`): arrays become
  `key[0]=v&key[1]=v`, nested objects become `key.subkey=v`, booleans become
  `1`/`0`, values are `encodeURI`-ed. Observed quirks, **unconfirmed**: `0` and
  `''` are skipped, while `false` is encoded as `0`.

## Usage (maintainer-requested: CRUD helpers, payload, URL helpers)

Replace `https://api.example.com` with your JSON:API backend:

```ts
import {
  prepareJsonApi,
  constructRelativeUrl,
  convertToJsonApi,
} from '@sveadmin/common/json-api'
import {
  loader,
} from '@sveadmin/common/loader'

const api = prepareJsonApi({
  url: 'https://api.example.com',
  loader,
})

// URL helpers — arrays → key[0], nested → key.sub, booleans → 1/0
const url = constructRelativeUrl('/articles', {
  'filter[published]': true,
  page: 2,
})
// → '/articles?filter[published]=1&page=2'

// CRUD method helpers — parsed JSON lands on .data
const list = await api.get({ url })
const articles = list.data

// convertToJsonApi payload — { data: { id, type, attributes } }
const payload = convertToJsonApi(
  { id: '1', title: 'JSON:API paints my bikeshed!' },
  'articles',
)
const created = await api.post({ url: '/articles', body: payload })
```

## Gotchas

- None known to the maintainer (2026-12-25). If the backend is not
  JSON:API-compatible, use [api-fetch](api-fetch.md) instead.

## See also

- [api-fetch](api-fetch.md) — the underlying fetch layer
- [status](status.md) — receives JSON:API error reports
- [../code-style.md](../code-style.md) — style conventions
