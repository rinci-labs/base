<script lang="ts">
  import { Tooltip } from "@ark-ui/svelte/tooltip";

  let { open = $bindable(), ...rest }: Tooltip.RootProps = $props();
</script>

<Tooltip.Root bind:open {...rest} />
