<script lang="ts">
  import { Dialog } from "@ark-ui/svelte/dialog";
  import { cn, dialogDescription } from "@rinci-labs/styles";

  let { ref = $bindable(null), class: className, ...rest }: Dialog.DescriptionProps = $props();
</script>

<Dialog.Description bind:ref {...rest} class={cn(dialogDescription, className)} />
