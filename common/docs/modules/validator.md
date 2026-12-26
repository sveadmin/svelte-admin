---
type: reference
title: validator
description: Field validation framework for input clusters — composable rule validators, reactive ValidatorStore, i18n-translated error codes. Needs refactoring (definitions/results coupling).
package: common
module: validator
status: reviewed
---

# validator

Field validation framework. Rule validators are factories returning
`(value) => IsValid` functions; `createFieldValidator` composes them into a
reactive `ValidatorStore`; `createValidatorMiddleware` runs a rule list and is
also the adapter into the api-fetch middleware pipeline. Error codes live in
`errors.ts`; English messages in `translation/en_GB.ts`, wired into i18n.

**Why not SvelteKit actions** (maintainer, 2026-12-25): the complications around
**input clusters**, where advanced operations are needed on the nested
components.

> Provenance: API, behavior notes and example verified against source. Purpose
> and why: maintainer-confirmed.

## Public API

Import from `@sveadmin/common/validator` or the package root.

### Core

| Export | Kind | Notes |
|---|---|---|
| `createFieldValidator` | factory | `(validators: ValidatorFunction[] \| ValidatorStore = []) => ValidatorStore` (`.svelte.ts`) |
| `createValidatorMiddleware` | factory | `(validators: ValidatorFunction[]) => (params?) => IsValid` — runs rules in order, **stops at the first failure**, collects `validatedValue`s |
| `passthroughValidator` | validator | ⚠️ legacy — see known issues |
| `identityKey` | symbol | rules carry an identity via `validator[identityKey]` |
| `IsValid`, `ValidatorFunction`, `ValidatorStore`, `AnyValidator`, `GenericValidatorData` etc. | types | from `types.ts` |

### Rule validators (22)

`allowedListValidator`, `blockedListValidator`, `emailValidator`,
`equalLengthValidator`, `greaterThanValidator`, `greaterThanOrEqualValidator`,
`hasLowercaseValidator`, `hasMemberValidator`, `hasUppercaseValidator`,
`lessThanValidator`, `lessThanOrEqualValidator`, `longerThanValidator`,
`longerThanOrEqualValidator`, `nestedValidator`, `notEqualToFieldValidator`,
`onlyLowercaseValidator`, `onlyUppercaseValidator`, `regexValidator`,
`requiredValidator`, `shorterThanValidator`, `shorterThanOrEqualValidator`,
`validDateValidator`

Internal (not exported from the barrel): `comparator`, `caseComparator`,
`lengthComparator`, `orValidator`.

## Behavior notes (from source)

- **IsValid:** `{ valid: boolean, error?: string (error CODE), message?: string
  (i18n-translated), validatedValue?: any }`.
- **Rule calls:** rules accept a raw value or `{ value, data }`; common data
  options: `errorCode`, `errorMessage`, `isValidatedValueAdded` (default `true`
  via `lib/config.ts`), `orValidators`, `valueFallback` (value or function —
  tried from call data, then factory data).
- **orValidators:** when a rule fails, the alternatives run on the same value;
  if one passes the result is valid, otherwise messages merge with `' OR '`
  and error codes with `', '`. Can be set per-rule (factory data) or per-call
  (`parameters.data.orValidators`).
- **createFieldValidator:** reactive `result` (`$state`), `validate(params)`,
  `validateElement(event)` (reads `event.target.value` only — selects marked
  TODO in source), `appendValidator`/`prependValidator`, `identities`.
- **Import side effect:** loading this module calls
  `i18n.addMultipleLocales(translations)` — en_GB error messages are registered
  into the **global** i18n store.
- **Error messages:** codes from `errors.ts` (e.g. `VALUE_REQUIRED`,
  `INVALID_EMAIL`) mapped to English text in `translation/en_GB.ts`, with
  `${limit}`/`${pattern}`/`${list}`/`${fieldName}` interpolation.

## Usage (maintainer-requested: composing, validateElement, IsValid, orValidators)

```svelte
<script lang="ts">
  import {
    createFieldValidator,
    requiredValidator,
    emailValidator,
  } from '@sveadmin/common/validator'

  // composing rules — runs in order, stops at the first failure
  const emailField = createFieldValidator([
    requiredValidator(),
    emailValidator(),
  ])
</script>

<!-- validateElement on input events -->
<input
  type="email"
  oninput={(event) => emailField.validateElement(event)}
/>

{#if !emailField.result.valid}
  <p>{emailField.result.message}</p> <!-- translated via i18n (en_GB) -->
{/if}
```

```ts
// IsValid results
const result = emailField.validate({ value: 'not-an-email' })
// { valid: false, error: 'INVALID_EMAIL', message: 'Please enter a valid email!' }
// passing rules collect their values into result.validatedValue (array)

// orValidators chaining — alternative acceptance paths:
// valid if email OR matches the fallback pattern; on failure both messages
// merge with ' OR '
import {
  regexValidator,
} from '@sveadmin/common/validator'

const contactField = createFieldValidator([
  emailValidator({
    orValidators: [regexValidator({ pattern: '^\\+[0-9 ]+$' })],
  }),
])
```

## Known issues

- **Needs refactoring** (maintainer, 2026-12-25): separate the validator
  **definitions** from the **results** — the current coupling creates weird
  reactivity issues down the line.
- **Dual implementations** (maintainer): the exported function-based rules
  coexist with a class-based `field-validator.svelte.ts` whose own header says
  it "remains as test" (contains a `console.log` debug leftover).
- **Legacy passthrough** (maintainer): `passthroughValidator` uses Svelte 4
  `readable` from `svelte/store` and its `validate` returns a boolean, not an
  `IsValid`.
- **i18n side effect** (maintainer): module import registers en_GB translations
  into the global i18n store.

## See also

- [i18n](i18n.md) — error message translation
- [api-fetch](api-fetch.md) — middleware integration point
- [../code-style.md](../code-style.md) — style conventions (rules/* spaced-paren style)
