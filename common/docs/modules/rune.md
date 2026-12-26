---
type: reference
title: rune
description: EXPERIMENTAL — shareable Svelte 5 $state wrapper objects (rune, readOnlyRune). Svelte 4-era concept, kept for object-replacement-safe reactivity.
package: common
module: rune
status: experimental
---

# rune — EXPERIMENTAL

> **Experimental** (maintainer, 2026-12-25): this module made more sense in
> Svelte 4. The idea behind it is that reactivity is done properly even when the
> binding is incorrectly implemented (object replacement). No usage examples yet;
> gotchas intentionally skipped for now. Treat as legacy/experimental — prefer
> plain Svelte 5 `$state` in new code unless the maintainer says otherwise.

Shareable reactive wrappers around `$state`, usable across module boundaries.
`rune()` wraps state with `get`/`set`/`value`; `readOnlyRune()` returns copies
on read and ignores writes.

> Provenance: API extracted from source (verified). **Third-party-derived** —
> file headers credit Jonathan Gamble (dev.to/jdgamble555, "using sharable runes
> with typescript in svelte5") — and the module keeps its upstream style,
> including semicolons. See [../code-style.md](../code-style.md).

## Public API

Import from the package root only — **no subpath export** for this module.

| Export | Kind | Signature |
|---|---|---|
| `rune` | factory | `<T>(initialValue: T \| Rune<T>) => Rune<T>` |
| `readOnlyRune` | factory | `<T>(initialValue: T \| Rune<T>) => Rune<T>` |
| `Rune<T>` | type | `{ isRune: boolean; value: T; get(): T; set(v: T): void }` |

Both factories pass through an existing rune unchanged (detected via the
`isRune` property).

## Usage

No examples yet (maintainer). Status: experimental — see the banner above.

## See also

- [../code-style.md](../code-style.md) — note on third-party-derived style
