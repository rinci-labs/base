# @rinci-labs/styles

The part of Rinci UI that does not depend on a framework: the theme tokens and the class recipes every adapter uses.

```css
/* app.css */
@import "tailwindcss";
@import "@rinci-labs/styles/theme.css";

@source "../node_modules/@rinci-labs/styles/dist";
```

```ts
import { button, cn } from "@rinci-labs/styles";

const className = cn(button({ variant: "outline", size: "sm" }), "w-full");
```

You normally get this package through an adapter (`@rinci-labs/solid`, `@rinci-labs/vue`, `@rinci-labs/svelte`). Use it directly to style your own elements, or to build an adapter for another framework.

## Install

```sh
bun add @rinci-labs/styles
```

Docs: https://ui.rin.ci

## License

MIT
