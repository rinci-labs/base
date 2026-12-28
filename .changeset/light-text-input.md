---
"@rinci/ui": minor
"@rinci/forms": patch
---

New `TextInput` (`@rinci/ui/text-input`) and `InputDate` (`@rinci/ui/input-date`). `Input` still carries `Input.Date`, `Input.DateRange`, `Input.Currency` and `Input.Color`, so importing it loads the calendar and the colour picker too. For a plain text box, import `TextInput` instead: same props, same look. `TextField` of `@rinci/forms` no longer loads the calendar and the colour picker.
