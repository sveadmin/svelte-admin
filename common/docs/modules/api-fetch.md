---
type: reference
title: api-fetch
description: Configurable fetch wrapper with a request/response middleware pipeline, loader and status integration.
package: common
module: api-fetch
status: reviewed
---

# api-fetch

Configurable `fetch` wrapper. `prepareApiFetch(constructor)` returns an async
fetch function; the constructor configures base URL, default method/headers/cache,
request and response middlewares, and integrates the `loader` and `status` stores.

**Why use it instead of native `fetch`** (maintainer, 2026-12-25): it is a
convenience wrapper that keeps the `loader` store aware of every fetching task.
Use it when visual feedback of network activity matters — the core case is
updating multiple rows with parallel network calls, where you need an easy way
to know when the whole process is finished. If network-activity feedback is not
important, use native `fetch` instead.

> Provenance: export list, signatures and behavior notes extracted from source
> (verified). The "why" paragraph is maintainer-provided.

## Public API

Import from `@sveadmin/common/api-fetch` or the package root.

| Export | Kind | Notes |
|---|---|---|
| `prepareApiFetch` | factory | `(constructor: ApiFetchConstructor) => (parameters: ApiFetchParameters) => Promise<ParsedResponse>` |
| `parseUtcDate` | helper | `(date: string) => Date` |
| `METHOD_DELETE/GET/PATCH/POST/PUT` | constants | HTTP method strings |
| `CACHE_NO_CACHE` | constant | `'no-cache'` (the default cache mode) |
| `ALLOWED_METHODS`, `Method` | constant + type | allowed method list and union type |
| `ApiFetchConstructor`, `ApiFetchParameters`, `ParsedResponse`, `FetchOptions`, `HeaderSection`, `RequestMiddleware`, `ResponseMiddleware` | types | from `types.ts` |
| `RequestMode`, `RequestCredentials`, `RequestCache`, `RequestRedirect`, `ReferrerPolicy` | types | copied from TS DOM lib (double-quoted style, see code-style.md) |

## Behavior notes (from source)

- **URL:** requests go to `baseUrl + url` (constructor `url` + per-call `url`).
- **Headers:** merged from constructor `headers`, per-call `headers`, and
  `protectedHeaders`. A header value may be a **function**, evaluated per request
  — use this for tokens that refresh.
- **Loader:** when a `loader` is configured and `isLoaderTriggered` is not
  `false`, each call registers a task before fetching and unregisters it once
  the response arrives (before response middlewares run).
- **Errors:** a failed request is reported to the `status` store (default: the
  global `status` singleton) as `{ message, type: STATUS_TYPE_ERROR }`; the
  returned object then carries an empty `text` and no `response`.
- **Middlewares:** request middlewares transform `FetchOptions` before the call;
  response middlewares transform the `ParsedResponse` afterwards.

## Usage (maintainer-requested example: PokéAPI)

```ts
import {
  prepareApiFetch,
} from '@sveadmin/common/api-fetch'
import {
  loader,
} from '@sveadmin/common/loader'

const pokeFetch = prepareApiFetch({
  url: 'https://pokeapi.co/api/v2',
  loader,
})

// single call
const { response } = await pokeFetch({ url: '/pokemon/pikachu' })
const pikachu = await response.json()

// parallel calls — loader.state stays true until every task finishes
const names = ['pikachu', 'bulbasaur', 'charmander']
const results = await Promise.all(
  names.map((name) => pokeFetch({ url: `/pokemon/${name}` })),
)
```

Note: the base URL is `https://pokeapi.co/api/v2` (the public PokéAPI base) —
adjust if your environment proxies it differently.

## Gotchas (maintainer)

- It is a convenience function whose main job is loader awareness — if visual
  feedback of network activity is not important, **do not use it** (use native
  `fetch`).
- If a network request gets stuck, the loader will not properly reset.
- Observed in source, **unconfirmed**: on a failed request (rejected promise)
  the task is also never unregistered — the catch path returns before
  `unregisterTask` runs. Please confirm whether this is intended.

## See also

- [json-api](json-api.md) — builds a JSON:API client on top of this module
- [loader](loader.md), [status](status.md) — stores integrated into fetch calls
- [../code-style.md](../code-style.md) — style conventions
