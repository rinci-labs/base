<script lang="ts">
  import { Accordion } from "@ark-ui/svelte/accordion";
  import { cn, accordionItem } from "@rinci-labs/styles";

  let { ref = $bindable(null), class: className, ...rest }: Accordion.ItemProps = $props();
</script>

<Accordion.Item bind:ref {...rest} class={cn(accordionItem, className)} />
