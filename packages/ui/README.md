# @rinci/ui

Accessible, themeable React components built on React Aria and Tailwind CSS v4.

```css
/* app.css */
@import "tailwindcss";
@import "@rinci/ui/styles";
```

```tsx
import { Button } from "@rinci/ui";
// or one component at a time
import { Button } from "@rinci/ui/button";

<Button variant="outline">Save</Button>;
```

Theme it by overriding the CSS variables from `@rinci/ui/styles` (`--primary`, `--radius`, `--ring`, ...) in `:root` and `.dark`.

## Install

```sh
bun add @rinci/ui
```

Docs: https://ui.rin.ci

## License

MIT
