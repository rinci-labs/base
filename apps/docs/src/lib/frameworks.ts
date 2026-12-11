/** Install and usage details per framework, shared by the landing page and the install guide. */
export const FRAMEWORKS = [
  {
    id: "react",
    name: "React",
    pkg: "@rinci/ui",
    coverage: "Full set",
    engine: "React Aria",
    file: "save-button.tsx",
    lang: "tsx",
    css: `@import "tailwindcss";
@import "@rinci/ui/styles";

@source "../node_modules/@rinci/ui/dist/**/*.js";`,
    usage: `import { Button } from "@rinci/ui";

export function SaveButton() {
  return <Button variant="outline">Save changes</Button>;
}`,
  },
  {
    id: "solid",
    name: "Solid",
    pkg: "@rinci/solid",
    coverage: "Core set",
    engine: "Ark UI",
    file: "save-button.tsx",
    lang: "tsx",
    css: `@import "tailwindcss";
@import "@rinci/styles/theme.css";

@source "../node_modules/@rinci/styles/dist";`,
    usage: `import { Button } from "@rinci/solid";

export function SaveButton() {
  return <Button variant="outline">Save changes</Button>;
}`,
  },
  {
    id: "vue",
    name: "Vue",
    pkg: "@rinci/vue",
    coverage: "Core set",
    engine: "Ark UI",
    file: "SaveButton.vue",
    lang: "vue",
    css: `@import "tailwindcss";
@import "@rinci/styles/theme.css";

@source "../node_modules/@rinci/styles/dist";`,
    usage: `<script setup lang="ts">
import { Button } from "@rinci/vue";
</script>

<template>
  <Button variant="outline">Save changes</Button>
</template>`,
  },
  {
    id: "svelte",
    name: "Svelte",
    pkg: "@rinci/svelte",
    coverage: "Core set",
    engine: "Ark UI",
    file: "SaveButton.svelte",
    lang: "svelte",
    css: `@import "tailwindcss";
@import "@rinci/styles/theme.css";

@source "../node_modules/@rinci/styles/dist";`,
    usage: `<script lang="ts">
  import { Button } from "@rinci/svelte";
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
      "args": ["-y", "@rinci/mcp"]
    }
  }
}`;

export const MCP_CLAUDE_CODE = "claude mcp add rinci-ui -- npx -y @rinci/mcp";
