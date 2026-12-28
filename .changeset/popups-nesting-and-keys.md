---
"@rinci/ui": patch
---

Select, Popover, HoverCard, NavigationMenu, Menubar and Tooltip:

- A Select, menu or dialog inside a Popover can be used without closing it.
- Escape in an open Select or HoverCard leaves the dialog around it open.
- Select: Enter right after opening picks the first option, options with an empty value work, resetting to `undefined` shows the placeholder, and `onClick` on an item no longer blocks selection.
- NavigationMenu panels stay open after a tap.
- Menubar: arrow keys inside an open menu move to the next one.
- `Tooltip.Trigger asChild` works on native elements, and `align` is applied.
