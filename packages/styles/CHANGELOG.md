# @rinci/styles

## 1.3.0

### Patch Changes

- Updated dependencies []:
  - @rinci/utils@1.3.0

## 1.2.1

### Patch Changes

- Updated dependencies []:
  - @rinci/utils@1.2.1

## 1.2.0

### Patch Changes

- [#23](https://github.com/rinci-labs/base/pull/23) [`4fdb9b5`](https://github.com/rinci-labs/base/commit/4fdb9b5f26503e0f8844bf4a94071a836cdf29d7) Thanks [@rafaalrazzak](https://github.com/rafaalrazzak)! - Dialog, Drawer, Modal and Sidebar:

  - Tab stays inside, also with a disabled or hidden last button.
  - Escape closes only the layer on top.
  - Closing no longer takes focus from where the app moved it.
  - Turning a phone keeps an open Modal and what was typed.
  - Works when opened from the mobile sidebar, and the page scrolls again afterwards.
  - The page no longer shifts sideways on open, and an initially open dialog no longer breaks server rendering.
  - A Drawer flicked away from its edge stays open.
  - `Sidebar.MenuButton asChild` renders its link once.

- [#23](https://github.com/rinci-labs/base/pull/23) [`faf769e`](https://github.com/rinci-labs/base/commit/faf769e722bffadb5541c8d731d3cfd66d04c2ff) Thanks [@rafaalrazzak](https://github.com/rafaalrazzak)! - Table, SwipeActions, SwipeButton, Carousel, Resizable, Card, Avatar, Accordion and Collapsible:

  - `Table.Data` keeps the selection on the same rows when `data` changes. The new `getRowId` does so for data that is fetched again.
  - Links and native buttons inside swipe rows and slides can be clicked.
  - `SwipeButton hold` needs the key to stay down.
  - A Resizable handle no longer sticks on touch screens.
  - Carousel buttons do not submit forms, and arrow keys stay with a field inside a slide.
  - Clickable card rows work from the keyboard.
  - `Avatar` shows its fallback when the image fails.
  - `Collapsible.Content` puts `className` on an inner element, so padding leaves no gap when closed.
  - Swipe, Skeleton and dialog motion respect reduced motion.

- Updated dependencies []:
  - @rinci/utils@1.2.0

## 1.1.0

### Patch Changes

- Updated dependencies []:
  - @rinci/utils@1.1.0

## 1.0.4

### Patch Changes

- Close overlays without a flicker and honour reduced motion ([#19](https://github.com/rinci-labs/base/issues/19))
- Updated dependencies []:
  - @rinci/utils@1.0.4

## 1.0.3

### Patch Changes

- Updated dependencies []:
  - @rinci/utils@1.0.3

## 1.0.2

### Patch Changes

- Updated dependencies []:
  - @rinci/utils@1.0.2

## 1.0.1

### Patch Changes

- [#10](https://github.com/rinci-labs/base/pull/10) [`fae6170`](https://github.com/rinci-labs/base/commit/fae6170d321096d9eeb823b5057b55bfcfc82a7b) Thanks [@rafaalrazzak](https://github.com/rafaalrazzak)! - Published from the release workflow through npm trusted publishing, so this version carries a provenance attestation. The previous version was published by hand and has none.
- Updated dependencies [[`fae6170`](https://github.com/rinci-labs/base/commit/fae6170d321096d9eeb823b5057b55bfcfc82a7b)]:
  - @rinci/utils@1.0.1

## 1.0.0

### Major Changes

- [#3](https://github.com/rinci-labs/base/pull/3) [`208c795`](https://github.com/rinci-labs/base/commit/208c79540c5e93c26c8b3919fbbe178db90385c7) Thanks [@rafaalrazzak](https://github.com/rafaalrazzak)! - First release under the `@rinci` scope. The React packages were published as `@almach/*` before; their API is unchanged, so migrating is a rename of the import paths.

  - New default theme from the RINCI brand: ink and paper neutrals, the signal accent on focus rings, Geist type, an 8px base radius and a softer layered shadow scale.
  - Fields show focus as a coloured border with a soft halo instead of an offset ring.
  - Cards, dialogs, popovers and tooltips use the new radius and elevation scale.
  - New `@rinci/styles`: the theme tokens (`theme.css`) and framework-neutral class recipes. `@rinci/ui/styles` now imports its tokens from it.
  - New adapters built on Ark UI: `@rinci/solid`, `@rinci/vue` and `@rinci/svelte`, released as 0.1.0 while they settle. They cover a core set of 20 components; React keeps the full set.
  - New `@rinci/mcp` 0.1.0: an MCP server that gives coding agents the component API, the blocks and the install steps.
  - The React packages share one version number, and so do the three adapters.
  - `exports` lists `types` before `import`, packages declare `sideEffects`, and each one ships a README and licence.

### Patch Changes

- Updated dependencies [[`208c795`](https://github.com/rinci-labs/base/commit/208c79540c5e93c26c8b3919fbbe178db90385c7)]:
  - @rinci/utils@1.0.0
