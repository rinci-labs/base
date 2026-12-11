<script lang="ts">
  import { Collapsible } from "@ark-ui/svelte/collapsible";
  import { cn, collapsibleRoot } from "@rinci-labs/styles";

  let { ref = $bindable(null), open = $bindable(), class: className, ...rest }: Collapsible.RootProps = $props();
</script>

<Collapsible.Root bind:ref bind:open {...rest} class={cn(collapsibleRoot, className)} />
