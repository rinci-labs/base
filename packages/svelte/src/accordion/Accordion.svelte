<script lang="ts">
  import { Accordion } from "@ark-ui/svelte/accordion";
  import { cn, accordionRoot } from "@rinci-labs/styles";

  let { ref = $bindable(null), value = $bindable(), class: className, ...rest }: Accordion.RootProps = $props();
</script>

<Accordion.Root bind:ref bind:value {...rest} class={cn(accordionRoot, className)} />
