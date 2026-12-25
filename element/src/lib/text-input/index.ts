import {
  defaultComponents,
} from '#lib/component/index.js'

import TextInput from './text-input.svelte'
import TextInputPlaceholder from './text-input-placeholder.svelte'
import TextWrappedInput from './text-wrapped-input.svelte'

import {
  COMPONENT_TEXT_INPUT,
  COMPONENT_TEXT_INPUT_WRAPPED,
} from './types.js'

export {
  TextInput,
  TextInputPlaceholder,
  TextWrappedInput,
}

export * from './types.js'

defaultComponents.add(
  COMPONENT_TEXT_INPUT,
  TextInput
)

defaultComponents.add(
  COMPONENT_TEXT_INPUT_WRAPPED,
  TextWrappedInput,
)