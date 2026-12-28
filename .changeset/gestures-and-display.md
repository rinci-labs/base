---
"@rinci/ui": minor
"@rinci/styles": patch
---

Table, SwipeActions, SwipeButton, Carousel, Resizable, Card, Avatar, Accordion and Collapsible:

- `Table.Data` keeps the selection on the same rows when `data` changes. The new `getRowId` does so for data that is fetched again.
- Links and native buttons inside swipe rows and slides can be clicked.
- `SwipeButton hold` needs the key to stay down.
- A Resizable handle no longer sticks on touch screens.
- Carousel buttons do not submit forms, and arrow keys stay with a field inside a slide.
- Clickable card rows work from the keyboard.
- `Avatar` shows its fallback when the image fails.
- `Collapsible.Content` puts `className` on an inner element, so padding leaves no gap when closed.
- Swipe, Skeleton and dialog motion respect reduced motion.
