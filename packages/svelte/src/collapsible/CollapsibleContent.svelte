<script lang="ts">
  import { Collapsible } from "@ark-ui/svelte/collapsible";
  import { cn, collapsibleContent } from "@rinci-labs/styles";

  let { ref = $bindable(null), class: className, ...rest }: Collapsible.ContentProps = $props();
</script>

<Collapsible.Content bind:ref {...rest} class={cn(collapsibleContent, className)} />
