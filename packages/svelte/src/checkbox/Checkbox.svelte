<script lang="ts">
  import { Checkbox } from "@ark-ui/svelte/checkbox";
  import {
    checkboxControl,
    checkboxIndicator,
    checkboxLabel,
    checkboxRoot,
    cn,
  } from "@rinci-labs/styles";

  let {
    ref = $bindable(null),
    checked = $bindable(),
    class: className,
    children,
    ...rest
  }: Checkbox.RootProps = $props();
</script>

<Checkbox.Root bind:ref bind:checked {...rest} class={cn(checkboxRoot, className)}>
  <Checkbox.Control class={checkboxControl}>
    <Checkbox.Indicator class={checkboxIndicator}>
      {#snippet asChild(props)}
        {@const attrs = props()}
        {#if !attrs.hidden}
          <svg
            {...attrs}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="3"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
        {/if}
      {/snippet}
    </Checkbox.Indicator>
    <Checkbox.Indicator indeterminate class={checkboxIndicator}>
      {#snippet asChild(props)}
        {@const attrs = props()}
        {#if !attrs.hidden}
          <svg
            {...attrs}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="3"
            stroke-linecap="round"
            aria-hidden="true"
          >
            <path d="M5 12h14" />
          </svg>
        {/if}
      {/snippet}
    </Checkbox.Indicator>
  </Checkbox.Control>
  {#if children}
    <Checkbox.Label class={checkboxLabel}>
      {@render children()}
    </Checkbox.Label>
  {/if}
  <Checkbox.HiddenInput />
</Checkbox.Root>
