<script lang="ts">
  import { Dialog } from "@ark-ui/svelte/dialog";

  let { open = $bindable(), ...rest }: Dialog.RootProps = $props();
</script>

<Dialog.Root bind:open {...rest} />
