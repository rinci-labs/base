<script lang="ts">
  import { Collapsible } from "@ark-ui/svelte/collapsible";
  import { cn, collapsibleTrigger } from "@rinci-labs/styles";

  let { ref = $bindable(null), class: className, ...rest }: Collapsible.TriggerProps = $props();
</script>

<Collapsible.Trigger bind:ref {...rest} class={cn(collapsibleTrigger, className)} />
