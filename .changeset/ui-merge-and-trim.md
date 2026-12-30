---
"@rinci/ui": minor
---

One component per job, and smaller bundles.

- `ColorPicker.Trigger` is the colour field with a popover that `InputColor` was; `InputColor`, `InputColorProps` and `Input.Color` are deprecated aliases of it. Its hidden form input now passes `form`.
- `<InputDate range />` is the date range field; `InputDateRange`, `InputDateRangeProps` and `Input.DateRange` are deprecated aliases of it. New `InputDateRangeModeProps` type.
- `Input.Date`, `Input.Currency`, `DateInput` and `DateInputProps` are deprecated: import `InputDate` and `InputCurrency` directly, and `TextInput` for a plain text box, so a text field no longer loads the calendar, colour picker and currency code. `Input` no longer adds these statics onto `TextInput` itself.
- Almost every entry is 1.5–2.5 kB smaller gzipped: shared style and motion constants are marked pure so unused ones are dropped, and duplicated code across Dialog, Drawer, Popover, Tooltip, DropdownMenu, Select, NavigationMenu, Calendar, InputCurrency and the swipe components now lives in shared internals. Carousel drops from 27.5 kB to 11.6 kB by no longer pulling in the React Aria button for its classes. ColorPicker grows by the popover its new Trigger needs.
- MonthPicker's `minMonth`/`maxMonth` memos now actually cache.
