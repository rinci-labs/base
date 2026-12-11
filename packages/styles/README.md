# @rinci/styles

The part of Rinci UI that does not depend on a framework: the theme tokens and the class recipes every adapter uses.

```css
/* app.css */
@import "tailwindcss";
@import "@rinci/styles/theme.css";

@source "../node_modules/@rinci/styles/dist";
```

```ts
import { button, cn } from "@rinci/styles";

const className = cn(button({ variant: "outline", size: "sm" }), "w-full");
```

You normally get this package through an adapter (`@rinci/solid`, `@rinci/vue`, `@rinci/svelte`). Use it directly to style your own elements, or to build an adapter for another framework.

## Install

```sh
bun add @rinci/styles
```

Docs: https://ui.rin.ci

## License

MIT
