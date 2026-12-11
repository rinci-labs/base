/** Install and usage details per framework, shared by the landing page and the install guide. */
export const FRAMEWORKS = [
  {
    id: "react",
    name: "React",
    pkg: "@rinci-labs/ui",
    coverage: "Full set",
    engine: "React Aria",
    file: "save-button.tsx",
    lang: "tsx",
    css: `@import "tailwindcss";
@import "@rinci-labs/ui/styles";

@source "../node_modules/@rinci-labs/ui/dist/**/*.js";`,
    usage: `import { Button } from "@rinci-labs/ui";

export function SaveButton() {
  return <Button variant="outline">Save changes</Button>;
}`,
  },
  {
    id: "solid",
    name: "Solid",
    pkg: "@rinci-labs/solid",
    coverage: "Core set",
    engine: "Ark UI",
    file: "save-button.tsx",
    lang: "tsx",
    css: `@import "tailwindcss";
@import "@rinci-labs/styles/theme.css";

@source "../node_modules/@rinci-labs/styles/dist";`,
    usage: `import { Button } from "@rinci-labs/solid";

export function SaveButton() {
  return <Button variant="outline">Save changes</Button>;
}`,
  },
  {
    id: "vue",
    name: "Vue",
    pkg: "@rinci-labs/vue",
    coverage: "Core set",
    engine: "Ark UI",
    file: "SaveButton.vue",
    lang: "vue",
    css: `@import "tailwindcss";
@import "@rinci-labs/styles/theme.css";

@source "../node_modules/@rinci-labs/styles/dist";`,
    usage: `<script setup lang="ts">
import { Button } from "@rinci-labs/vue";
</script>

<template>
  <Button variant="outline">Save changes</Button>
</template>`,
  },
  {
    id: "svelte",
    name: "Svelte",
    pkg: "@rinci-labs/svelte",
    coverage: "Core set",
    engine: "Ark UI",
    file: "SaveButton.svelte",
    lang: "svelte",
    css: `@import "tailwindcss";
@import "@rinci-labs/styles/theme.css";

@source "../node_modules/@rinci-labs/styles/dist";`,
    usage: `<script lang="ts">
  import { Button } from "@rinci-labs/svelte";
</script>

<Button variant="outline">Save changes</Button>`,
  },
] as const;

export type FrameworkId = (typeof FRAMEWORKS)[number]["id"];

export const CORE_SET = [
  "Accordion",
  "Alert",
  "Avatar",
  "Badge",
  "Button",
  "Card",
  "Checkbox",
  "Collapsible",
  "Dialog",
  "Input",
  "Label",
  "Popover",
  "Progress",
  "RadioGroup",
  "Separator",
  "Skeleton",
  "Switch",
  "Tabs",
  "Textarea",
  "Tooltip",
] as const;

export const MCP_CONFIG = `{
  "mcpServers": {
    "rinci-ui": {
      "command": "npx",
      "args": ["-y", "@rinci-labs/mcp"]
    }
  }
}`;

export const MCP_CLAUDE_CODE =
  "claude mcp add rinci-ui -- npx -y @rinci-labs/mcp";
