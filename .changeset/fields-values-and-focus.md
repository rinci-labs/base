---
"@rinci/ui": patch
---

Fields:

- Checkbox, Radio, Switch, Slider, Tree and FileUpload show keyboard focus.
- `InputOtp` calls `onComplete` for every new full code.
- `Input.Currency` reports the rounded amount it shows, and follows a parent that caps it.
- Date fields follow a parent update after partial typing, and `readOnly` blocks stepping and the calendar.
- Disabled composite fields are no longer submitted, and `form` reaches their hidden inputs.
- `Calendar`: a controlled `month` keeps keyboard focus on the day, and `disabled={{ before: new Date() }}` allows today.
- `NumberField` applies `validate`, and `FileUpload` applies `acceptedFileTypes` to picked files.
- `Input.Color`: `id` now sits on the text field, so a label names it.
