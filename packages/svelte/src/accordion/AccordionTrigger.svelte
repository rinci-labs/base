<script lang="ts">
  import { Accordion } from "@ark-ui/svelte/accordion";
  import { accordionTrigger, cn } from "@rinci-labs/styles";

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...rest
  }: Accordion.ItemTriggerProps = $props();
</script>

<Accordion.ItemTrigger bind:ref {...rest} class={cn(accordionTrigger, className)}>
  {@render children?.()}
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="m6 9 6 6 6-6" />
  </svg>
</Accordion.ItemTrigger>
