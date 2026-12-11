<script lang="ts">
  import { Popover } from "@ark-ui/svelte/popover";

  let { open = $bindable(), ...rest }: Popover.RootProps = $props();
</script>

<Popover.Root bind:open {...rest} />
