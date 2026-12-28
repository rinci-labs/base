---
"@rinci/ui": patch
"@rinci/styles": patch
---

Dialog, Drawer, Modal and Sidebar:

- Tab stays inside, also with a disabled or hidden last button.
- Escape closes only the layer on top.
- Closing no longer takes focus from where the app moved it.
- Turning a phone keeps an open Modal and what was typed.
- Works when opened from the mobile sidebar, and the page scrolls again afterwards.
- The page no longer shifts sideways on open, and an initially open dialog no longer breaks server rendering.
- A Drawer flicked away from its edge stays open.
- `Sidebar.MenuButton asChild` renders its link once.
