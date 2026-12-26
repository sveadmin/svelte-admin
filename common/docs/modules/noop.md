---
type: reference
title: noop
description: No-operation functions for default/placeholder callbacks.
package: common
module: noop
status: reviewed
---

# noop

No-operation functions for **default/placeholder callbacks** (maintainer,
2026-12-25) — places that require a callable but have nothing to do.

> Provenance: extracted from source (verified). Purpose: maintainer-provided.

## Public API

Import from `@sveadmin/common/noop` or the package root.

| Export | Kind | Signature |
|---|---|---|
| `noop` | function | `() => void` |
| `noopTrue` | function | `() => true` |

## Usage

Use as a default callback where an optional handler is required, e.g.
`onclick = { onClose ?? noop }`. One-liner suffices for this module
(maintainer).

## See also

- [../code-style.md](../code-style.md)
