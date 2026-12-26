import type{
  ValueHandler,
} from '#lib/types.js'

export function createValueHandler(value?: any | null, key?: string): ValueHandler<any> {
  if (!value) {
    value = null
  }

  key = key || value?.toString()

  const store: ValueHelperStore = $state({
    current: value,
    display: value?.toString() ?? '',
    inputFocused: false,
    key: key,
    original: key,
    suggestionSelectionInProgress: false,
    value: value ?? null,
  })

  function getDisplay() {
    return store.display
  }
  
  function setDisplay(displayValue: string) {
    store.display = displayValue
  }
  
  function getValue() {
    return store.value
  }

  function commitDisplay(value: any) {
    
  }

  function setValueFromExternal(value: any) {
    
  }

  function setValueFromInternal(value: any) {

  }

  return {
    get display () { return getDisplay() },
    set display (displayValue: string) { setDisplay(displayValue) },
    get value () { return getValue() },
    set value (value: string) { },
    commitDisplay,
    setValueFromExternal,
    setValueFromInternal,
  }
}