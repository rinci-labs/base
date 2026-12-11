# @rinci-labs/ui

Accessible, themeable React components built on React Aria and Tailwind CSS v4.

```css
/* app.css */
@import "tailwindcss";
@import "@rinci-labs/ui/styles";
```

```tsx
import { Button } from "@rinci-labs/ui";
// or one component at a time
import { Button } from "@rinci-labs/ui/button";

<Button variant="outline">Save</Button>;
```

Theme it by overriding the CSS variables from `@rinci-labs/ui/styles` (`--primary`, `--radius`, `--ring`, ...) in `:root` and `.dark`.

## Install

```sh
bun add @rinci-labs/ui
```

Docs: https://ui.rin.ci

## License

MIT
