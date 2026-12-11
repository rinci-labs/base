# @rinci-labs/solid

[Rinci UI](https://github.com/rinci-labs/base) components for SolidJS. Behaviour comes from [Ark UI](https://ark-ui.com), styling from the class recipes in `@rinci-labs/styles`, so components look the same as in the React, Vue and Svelte adapters.

## Install

```sh
bun add @rinci-labs/solid @rinci-labs/styles solid-js
bun add -d tailwindcss tailwindcss-animate
```

## Tailwind CSS setup

Tailwind CSS v4, in your global stylesheet:

```css
@import "tailwindcss";
@import "@rinci-labs/styles/theme.css";

@source "../node_modules/@rinci-labs/solid/dist";
@source "../node_modules/@rinci-labs/styles/dist";
```

The component classes are defined in `@rinci-labs/styles`, so its `dist` must be scanned too. Adjust the relative paths to where your stylesheet lives. `theme.css` loads the `tailwindcss-animate` plugin.

## Usage

```tsx
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@rinci-labs/solid";

export function DeleteProject() {
  return (
    <Dialog>
      <DialogTrigger
        asChild={(props) => <Button variant="destructive" {...props()} />}
      >
        Delete project
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>Delete project?</DialogTitle>
        <DialogDescription>This cannot be undone.</DialogDescription>
      </DialogContent>
    </Dialog>
  );
}
```

Every component takes `class`, merged after the recipe classes, and passes other props to the underlying element or Ark UI part. Variant props (`variant`, `size`, `orientation`) match the recipe variants.

The package ships a browser build and a server build (`solid-js` SSR output), selected through `exports` conditions.

Docs: https://ui.rin.ci

## License

MIT
