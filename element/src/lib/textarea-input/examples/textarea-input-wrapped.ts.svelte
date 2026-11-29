<script lang="ts">
  import {
    TextareaWrappedInput,
  } from '$lib/textarea-input/index.js'

  import {
    GridLine,
  } from '$lib/grid/index.js'

  import {
    SIZE_SMALL,
    SIZE_LARGE,
    SIZE_EXTRA_LARGE,
  } from '$lib/types.js'

</script>

<GridLine>
  <span class="grid-span-4">Showing off a placeholder</span>
  <TextareaWrappedInput class="grid-span-8" placeholder="This is the placeholder" />
</GridLine>