import {
  defaultComponents,
} from '$lib/component/index.js'

import TextareaInput from './textarea-input.svelte'
import TextareaWrappedInput from './textarea-wrapped-input.svelte'

import {
  COMPONENT_TEXTAREA_INPUT,
  COMPONENT_TEXTAREA_INPUT_WRAPPED,
} from './types.js'

export {
  TextareaInput,
  TextareaWrappedInput,
}

export * from './types.js'

defaultComponents.add(
  COMPONENT_TEXTAREA_INPUT,
  TextareaInput
)

defaultComponents.add(
  COMPONENT_TEXTAREA_INPUT_WRAPPED,
  TextareaWrappedInput
)