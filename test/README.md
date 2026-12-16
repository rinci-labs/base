# Tests

`bun test`, with happy-dom and Testing Library. Run from the package:

```sh
cd packages/ui && bun test              # all component tests
cd packages/ui && bun test test/tabs    # one file
cd apps/docs && bun test                # every docs page renders cleanly
bun run test                            # both, from the repo root
```

`test/setup.ts` is preloaded through each package's `bunfig.toml`. It
registers the DOM, stubs `ResizeObserver` and `matchMedia`, settles async
work inside `act()` after each test, and **fails the test if anything calls
`console.error`**. React reports bad props, missing keys, invalid nesting and
updates outside `act()` that way, so a warning is a failure.

## Writing a component test

- One file per component: `packages/ui/test/<component>.test.tsx`.
- `const user = userEvent.setup({ delay: null })`, and drive everything through
  `user.click`, `user.keyboard`, `user.type`, `user.tab`. Calling
  `element.focus()` or `element.click()` directly runs outside `act()` and
  fails the test.
- Query by role and accessible name (`getByRole("button", { name: "Save" })`),
  as a user or screen reader would find it.
- Cover what a user does: render, the main interaction, keyboard, controlled
  and uncontrolled use, disabled, and the ARIA state that changes.
- Overlays render in a portal: query `screen`, not the render container.
