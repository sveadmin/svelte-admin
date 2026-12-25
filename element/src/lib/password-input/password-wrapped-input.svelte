<script lang="ts">
  // @ts-ignore: This is a functioning and correct import, sometimes TS does not understand svelte files
  import PasswordInput from './password-input.svelte.js'

  import type {
    PasswordWrappedInputProps,
  } from './types.js'

  import {
    ClusterWrapped,
  } from '#lib/cluster/index.js';

  import {
    mergeProperties,
  } from '#lib/helper/index.js';

  let {
    childrenConfig = $bindable({}),
    componentConfig = $bindable({}),
    class: classList = $bindable(),
    size,
    style = $bindable(),
    value = $bindable(''),
    ...passthrough
  } : PasswordWrappedInputProps = $props()

  let containerConfig = $derived.by(() => {
    return mergeProperties(
      childrenConfig?.container,
      childrenConfig?.[5],
      componentConfig?.container?.input?.config,
      componentConfig?.[5]?.input?.config,
    )
  })
</script>

<inputcontainer {...containerConfig}>
  <PasswordInput {...passthrough}
    {childrenConfig}
    {componentConfig}
    cluster={ClusterWrapped}
    bind:value={value} />
</inputcontainer>