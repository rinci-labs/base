<script lang="ts">
  import { Progress } from "@ark-ui/svelte/progress";
  import { cn, progressRange, progressRoot, progressTrack } from "@rinci-labs/styles";

  let {
    ref = $bindable(null),
    value = $bindable(),
    class: className,
    children,
    ...rest
  }: Progress.RootProps = $props();
</script>

<Progress.Root bind:ref bind:value {...rest} class={cn(progressRoot, className)}>
  {@render children?.()}
  <Progress.Track class={progressTrack}>
    <Progress.Range class={progressRange} />
  </Progress.Track>
</Progress.Root>
