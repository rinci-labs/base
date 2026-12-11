<script lang="ts">
  import { Dialog } from "@ark-ui/svelte/dialog";
  import { Portal } from "@ark-ui/svelte/portal";
  import {
    cn,
    dialogBackdrop,
    dialogCloseTrigger,
    dialogContent,
    dialogPositioner,
  } from "@rinci-labs/styles";

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...rest
  }: Dialog.ContentProps = $props();
</script>

<Portal>
  <Dialog.Backdrop class={dialogBackdrop} />
  <Dialog.Positioner class={dialogPositioner}>
    <Dialog.Content bind:ref {...rest} class={cn(dialogContent, className)}>
      {@render children?.()}
      <Dialog.CloseTrigger class={dialogCloseTrigger} aria-label="Close">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
      </Dialog.CloseTrigger>
    </Dialog.Content>
  </Dialog.Positioner>
</Portal>
