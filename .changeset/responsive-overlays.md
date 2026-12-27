---
"@rinci/ui": patch
---

Sidebar, popovers, calendars and bars now fit small screens and narrow containers.

- Sidebar: pressing outside the mobile sheet closes it. The sheet always shows labels, even when the desktop sidebar is collapsed. A `contained` sidebar stays inline on phones instead of disappearing.
- Popover, HoverCard, DropdownMenu: content taller than the free space scrolls instead of spilling out, and content never gets wider than the screen. `className` on `Popover.Content` and `HoverCard.Content` now styles the element that directly wraps your content, so layout and `max-h-*` classes work.
- Calendar: days shrink with the available width and months wrap by the calendar's own width. Range days are readable in dark mode, the range has no gaps when the calendar is wide, and its rounded ends follow the locale's first day of the week.
- Input.DateRange: stays on one line whenever it fits and wraps by its own width. Clicking anywhere in the field focuses the nearest segment.
- Pagination, Toolbar, Menubar, NavigationMenu: items wrap when they do not fit. NavigationMenu panels use one column on phones.
- InputOTP: slots shrink on very narrow screens.
- `useIsMobile` matches Tailwind's `md` breakpoint: a screen exactly 768px wide now counts as desktop.
