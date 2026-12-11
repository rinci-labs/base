<script lang="ts">
  import { Dialog } from "@ark-ui/svelte/dialog";
  import { cn, dialogTitle } from "@rinci-labs/styles";

  let { ref = $bindable(null), class: className, ...rest }: Dialog.TitleProps = $props();
</script>

<Dialog.Title bind:ref {...rest} class={cn(dialogTitle, className)} />
