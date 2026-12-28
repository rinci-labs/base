---
"@rinci/ui": patch
---

`Modal.Body` with content taller than the modal can be scrolled again. Its own scrollbar changed the text width, which restarted the height animation and hid the scrollbar for good.
