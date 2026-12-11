# @rinci-labs/svelte

Rinci UI components for Svelte 5. Behaviour comes from
[Ark UI](https://ark-ui.com), styling from `@rinci-labs/styles`, so the
components look the same as the React, Solid and Vue adapters.

## Install

```bash
bun add @rinci-labs/svelte @rinci-labs/styles
```

Requires Svelte 5.29 or newer and Tailwind CSS v4.

## Tailwind CSS setup

In your global stylesheet:

```css
@import "tailwindcss";
@import "@rinci-labs/styles/theme.css";
@source "../node_modules/@rinci-labs/svelte/dist";
```

The `@source` path is relative to the stylesheet. Point it at wherever
`node_modules` sits in your project.

## Usage

```svelte
<script lang="ts">
  import {
    Button,
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
  } from "@rinci-labs/svelte";

  let tab = $state("account");
</script>

<Tabs bind:value={tab}>
  <TabsList variant="underline">
    <TabsTrigger value="account">Account</TabsTrigger>
    <TabsTrigger value="billing">Billing</TabsTrigger>
  </TabsList>
  <TabsContent value="account">
    <Button onclick={() => (tab = "billing")}>Go to billing</Button>
  </TabsContent>
  <TabsContent value="billing">
    <Button variant="outline" size="sm">Download invoice</Button>
  </TabsContent>
</Tabs>
```

Every component takes `class`, merged after the built-in classes, and passes
other props to the underlying element or Ark UI part. Stateful components
support `bind:value`, `bind:checked` or `bind:open`, and all of them expose
`bind:ref` for the root element.

The full list of components is in
[docs/adapters.md](https://github.com/rinci-labs/base/blob/main/docs/adapters.md).
