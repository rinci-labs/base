<script lang="ts">
  import { Tooltip } from "@ark-ui/svelte/tooltip";

  let { ref = $bindable(null), ...rest }: Tooltip.TriggerProps = $props();
</script>

<Tooltip.Trigger bind:ref {...rest} />
