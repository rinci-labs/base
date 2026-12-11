export const FRAMEWORKS = ["react", "solid", "vue", "svelte"] as const;

export type Framework = (typeof FRAMEWORKS)[number];

const PACKAGE: Record<Framework, string> = {
  react: "@rinci-labs/ui",
  solid: "@rinci-labs/solid",
  vue: "@rinci-labs/vue",
  svelte: "@rinci-labs/svelte",
};

const USAGE: Record<Framework, string> = {
  react: `import { Button } from "@rinci-labs/ui";

export function Save() {
  return <Button variant="outline">Save</Button>;
}`,
  solid: `import { Button } from "@rinci-labs/solid";

export function Save() {
  return <Button variant="outline">Save</Button>;
}`,
  vue: `<script setup lang="ts">
import { Button } from "@rinci-labs/vue";
</script>

<template>
  <Button variant="outline">Save</Button>
</template>`,
  svelte: `<script lang="ts">
  import { Button } from "@rinci-labs/svelte";
</script>

<Button variant="outline">Save</Button>`,
};

const NOTES: Record<Framework, string> = {
  react:
    "React has the full component set, built on React Aria Components. Forms: @rinci-labs/forms. Data: @rinci-labs/query.",
  solid:
    "The Solid adapter covers the core set (see docs/adapters.md in the repository) and is built on Ark UI.",
  vue: "The Vue adapter covers the core set (see docs/adapters.md in the repository) and is built on Ark UI.",
  svelte:
    "The Svelte adapter needs Svelte 5. It covers the core set (see docs/adapters.md in the repository) and is built on Ark UI.",
};

export function installGuide(framework: Framework): string {
  const pkg = PACKAGE[framework];
  const styles =
    framework === "react"
      ? `@import "tailwindcss";
@import "@rinci-labs/ui/styles";

@source "../node_modules/@rinci-labs/ui/dist/**/*.js";`
      : `@import "tailwindcss";
@import "@rinci-labs/styles/theme.css";

@source "../node_modules/@rinci-labs/styles/dist";
@source "../node_modules/${pkg}/dist";`;

  return [
    `# Install Rinci UI for ${framework}`,
    "",
    "Requires Tailwind CSS v4.",
    "",
    "## 1. Install",
    "",
    "```sh",
    `bun add ${pkg}`,
    "```",
    "",
    "npm, pnpm and yarn work the same way.",
    "",
    "## 2. Add the theme to your root CSS file",
    "",
    "```css",
    styles,
    "```",
    "",
    "Adjust the @source paths so they point at node_modules from that CSS file.",
    "Dark mode: add the `dark` class to <html> or any ancestor.",
    "",
    "## 3. Use a component",
    "",
    "```",
    USAGE[framework],
    "```",
    "",
    NOTES[framework],
    "",
    "Theme it by overriding the CSS variables (--primary, --radius, --ring, ...) in :root and .dark.",
  ].join("\n");
}
