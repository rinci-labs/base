<script lang="ts">
  import { Dialog } from "@ark-ui/svelte/dialog";

  let { ref = $bindable(null), ...rest }: Dialog.TriggerProps = $props();
</script>

<Dialog.Trigger bind:ref {...rest} />
