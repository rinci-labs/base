<script lang="ts">
  import { Dialog } from "@ark-ui/svelte/dialog";

  let { ref = $bindable(null), ...rest }: Dialog.CloseTriggerProps = $props();
</script>

<Dialog.CloseTrigger bind:ref {...rest} />
