<script lang="ts">
  import { Accordion } from "@ark-ui/svelte/accordion";
  import { accordionContent, accordionContentInner, cn } from "@rinci-labs/styles";

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...rest
  }: Accordion.ItemContentProps = $props();
</script>

<Accordion.ItemContent bind:ref {...rest} class={cn(accordionContent, className)}>
  <div class={accordionContentInner}>
    {@render children?.()}
  </div>
</Accordion.ItemContent>
