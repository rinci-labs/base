import { MonthPicker } from "@rinci-labs/ui";
import * as React from "react";
import { ComponentDoc } from "../../component-doc";

export function MonthPickerPage() {
  return (
    <ComponentDoc
      name="Month Picker"
      description="Month and year dropdowns with arrows for picking a whole month."
      examples={[
        {
          title: "Default",
          description: "Uncontrolled, defaults to the current month.",
          preview: (
            <div className="w-full max-w-xs">
              <MonthPicker />
            </div>
          ),
          code: `<MonthPicker />`,
          centered: false,
        },
        {
          title: "Controlled",
          description: "Drive the month with value and onChange.",
          preview: <ControlledMonthPicker />,
          code: `const [month, setMonth] = React.useState(new Date());

<MonthPicker value={month} onChange={setMonth} />`,
          centered: false,
        },
        {
          title: "Bounded range",
          description: "Limit selection with minDate and maxDate.",
          preview: <BoundedMonthPicker />,
          code: `<MonthPicker
  minDate={new Date(2024, 0, 1)}
  maxDate={new Date(2026, 11, 1)}
/>`,
          centered: false,
        },
        {
          title: "Narrow container",
          description: "Selects shrink and truncate instead of overflowing.",
          preview: (
            <div className="w-56">
              <MonthPicker />
            </div>
          ),
          code: `<div className="w-56">
  <MonthPicker />
</div>`,
          centered: false,
        },
        {
          title: "Disabled",
          preview: (
            <div className="w-full max-w-xs">
              <MonthPicker disabled />
            </div>
          ),
          code: `<MonthPicker disabled />`,
          centered: false,
        },
        {
          title: "Short names",
          description: "Abbreviate month names with monthFormat.",
          preview: (
            <div className="w-full max-w-xs">
              <MonthPicker
                monthFormat="short"
                defaultValue={new Date(2026, 8, 1)}
              />
            </div>
          ),
          code: `<MonthPicker monthFormat="short" defaultValue={new Date(2026, 8, 1)} />`,
          centered: false,
        },
        {
          title: "Month range",
          description: "Two pickers that bound each other.",
          preview: <MonthRangePicker />,
          code: `const [from, setFrom] = React.useState(new Date(2026, 0, 1));
const [to, setTo] = React.useState(new Date(2026, 5, 1));

<p className="text-sm font-medium">From</p>
<MonthPicker value={from} onChange={setFrom} maxDate={to} />

<p className="text-sm font-medium">To</p>
<MonthPicker value={to} onChange={setTo} minDate={from} />`,
          centered: false,
        },
      ]}
      props={[
        {
          name: "value",
          type: "Date",
          description: "Controlled month. The day of the date is ignored.",
        },
        {
          name: "defaultValue",
          type: "Date",
          default: "new Date()",
          description: "Initial month when uncontrolled.",
        },
        {
          name: "onChange",
          type: "(date: Date) => void",
          description: "Fires with the 1st of the newly selected month.",
        },
        {
          name: "minDate",
          type: "Date",
          description: "Earliest selectable month.",
        },
        {
          name: "maxDate",
          type: "Date",
          description: "Latest selectable month.",
        },
        {
          name: "monthFormat",
          type: '"long" | "short"',
          default: '"long"',
          description: "Month name display style.",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description: "Disables the entire control.",
        },
      ]}
    />
  );
}

function ControlledMonthPicker() {
  const [month, setMonth] = React.useState(new Date(2026, 6, 1));
  return (
    <div className="w-full max-w-xs space-y-2">
      <MonthPicker value={month} onChange={setMonth} />
      <p className="text-sm text-muted-foreground">
        Selected:{" "}
        <span className="font-medium text-foreground">
          {month.toLocaleDateString("en-US", {
            month: "long",
            year: "numeric",
          })}
        </span>
      </p>
    </div>
  );
}

function MonthRangePicker() {
  const [from, setFrom] = React.useState(new Date(2026, 0, 1));
  const [to, setTo] = React.useState(new Date(2026, 5, 1));
  return (
    <div className="grid w-full max-w-xl gap-4 sm:grid-cols-2">
      <div className="space-y-1.5">
        <p className="text-sm font-medium">From</p>
        <MonthPicker value={from} onChange={setFrom} maxDate={to} />
      </div>
      <div className="space-y-1.5">
        <p className="text-sm font-medium">To</p>
        <MonthPicker value={to} onChange={setTo} minDate={from} />
      </div>
    </div>
  );
}

function BoundedMonthPicker() {
  const [month, setMonth] = React.useState(new Date(2025, 0, 1));
  return (
    <div className="w-full max-w-xs">
      <MonthPicker
        value={month}
        onChange={setMonth}
        minDate={new Date(2024, 0, 1)}
        maxDate={new Date(2026, 11, 1)}
      />
    </div>
  );
}
