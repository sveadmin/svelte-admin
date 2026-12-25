<script lang="ts">
  import {
    SIZE_MEDIUM,
  } from '#lib/types.js'

  import {
    ariaParser,
    dataParser,
    normalizeArray,
    normalizeVisibleSizeExactKey,
    mergeProperties,
    wrapOnMouseAction,
  } from '#lib/helper/index.js'

  import {
    Literal,
  } from '#lib/literal/index.js'

  import type {
    LiteralDisplayProps,
    ComponentLiteral,
  } from '#lib/literal/index.js'

  import {
    prepareCopyValue,
  } from '#lib/text-display/action/index.js'

  import type {
    TextareaDisplayProps,
  } from  './types.js'

  import './textarea-display.css'

  let {
    aria = {},
    children,
    childrenConfig,
    class: classList = $bindable([]),
    componentConfig,
    data = {},
    instance = $bindable({ref: undefined}),
    isCopyingEnabledOnClick = false,
    isHTML = true,
    isUnsanitizedSnippetAllowed = false,
    literalClass = $bindable([]),
    literalStyle = $bindable([]),
    onClick,
    size = SIZE_MEDIUM,
    style = $bindable([]),
    value = $bindable(''),
    visibleHeight,
    visibleWidth,
    ...passthrough
  } : TextareaDisplayProps = $props()

  const Component = componentConfig?.literal?.component
    || componentConfig?.[0]?.component
    || Literal

  let ariaParsed: {[key: string] : string} = $derived(ariaParser(aria)),
    classes: string[] = $derived(normalizeArray(classList, ' ')),
    dataParsed: {[key: string] : string} = $derived(dataParser(data)),
    onElementClick = (isCopyingEnabledOnClick)
      ? wrapOnMouseAction(prepareCopyValue(() => value), onClick)
      : onClick,
    styles: string[] = $derived(normalizeArray(style, ';'))

  const textareaStyles = $derived(mergeProperties(
    {
      style: styles
    },
    {
      style: normalizeVisibleSizeExactKey(visibleHeight, 'height')
    },
    {
      style: normalizeVisibleSizeExactKey(visibleWidth, 'width')
    }
  ))

  const literalConfig : LiteralDisplayProps = $derived(mergeProperties(
    passthrough,
    childrenConfig?.literal,
    childrenConfig?.[0],
    componentConfig?.literal?.display?.config,
    componentConfig?.[0]?.display?.config,
    {
      class: literalClass,
      isHTML,
      style: literalStyle
    },
  ))

</script>

<sveatextarea {...ariaParsed}
  class={classes.join(' ')}
  {...dataParsed}
  data-size={size}
  onclick={onElementClick}
  style={styles.join(';')}
  bind:this={instance.ref} >
  {#if isUnsanitizedSnippetAllowed
    && children}
    {@render children()}
  {:else}
    <Component {...literalConfig} bind:value/>
  {/if}
</sveatextarea>