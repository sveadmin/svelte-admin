---
type: reference
title: window-scroll
description: Computes cumulative scroll offsets of an element — used for scroll position restoration.
package: common
module: window-scroll
status: reviewed
---

# window-scroll

Walks up the DOM from a base element, summing `scrollLeft`/`scrollTop` up to
`document.body`, and returns the cumulative offsets. Used for **scroll position
restoration** (maintainer, 2026-12-25).

> Provenance: extracted from source (verified). Purpose: maintainer-provided.

## Public API

Import from the package root only — **no subpath export** for this module.

| Export | Kind | Signature |
|---|---|---|
| `getWindowScroll` | function | `(baseElement: HTMLElement) => ScrollData` |
| `ScrollData` | type | `{ scrollX: number; scrollY: number }` |

Note: written as an arrow-function constant — one of the few exports not using
a `function` declaration (see [../code-style.md](../code-style.md)).

## Usage

One-liner (maintainer): call `getWindowScroll(element)` before/after navigation
to capture and restore scroll positions. No further examples for this module.

## See also

- [../code-style.md](../code-style.md)
