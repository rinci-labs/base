<script lang="ts">
  import { Popover } from "@ark-ui/svelte/popover";

  let { ref = $bindable(null), ...rest }: Popover.TriggerProps = $props();
</script>

<Popover.Trigger bind:ref {...rest} />
