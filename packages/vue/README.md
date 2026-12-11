# @rinci-labs/vue

[Rinci UI](https://github.com/rinci-labs/base) components for Vue 3. Behaviour comes from [Ark UI](https://ark-ui.com), styling from the class recipes in `@rinci-labs/styles`, so the components look the same as in the other Rinci UI adapters.

## Install

```sh
bun add @rinci-labs/vue @rinci-labs/styles
```

Requires Vue 3.5 or newer and Tailwind CSS v4.

## Tailwind CSS setup

```css
@import "tailwindcss";
@import "@rinci-labs/styles/theme.css";

@source "../node_modules/@rinci-labs/vue/dist";
@source "../node_modules/@rinci-labs/styles/dist";
```

The `@source` paths are relative to the CSS file. The class strings live in `@rinci-labs/styles`, so keep both lines.

## Usage

```vue
<script setup lang="ts">
import { ref } from "vue";
import {
  Button,
  Input,
  Label,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@rinci-labs/vue";

const name = ref("");
</script>

<template>
  <Tabs default-value="profile">
    <TabsList variant="underline">
      <TabsTrigger value="profile">Profile</TabsTrigger>
      <TabsTrigger value="billing">Billing</TabsTrigger>
    </TabsList>
    <TabsContent value="profile" class="space-y-2">
      <Label for="name">Name</Label>
      <Input id="name" v-model="name" placeholder="Ada Lovelace" />
      <Button variant="outline" @click="name = ''">Clear</Button>
    </TabsContent>
    <TabsContent value="billing">No invoices yet.</TabsContent>
  </Tabs>
</template>
```

Variant props (`variant`, `size`, `orientation`) take the values of the matching recipe. Every other prop, attribute and listener is passed to the underlying element or Ark UI part, and `class` is merged last. Stateful components accept the props, events and `v-model` of the Ark UI root they wrap.

Docs: https://ui.rin.ci

## License

MIT
