import { Button, Calendar, Popover } from "@rinci-labs/ui";
import { CalendarDays } from "lucide-react";
import * as React from "react";
import { ComponentDoc } from "../../component-doc";

type DateRange = { from?: Date; to?: Date };

export function CalendarPage() {
  return (
    <ComponentDoc
      name="Calendar"
      description="Date picker for a single date, multiple dates, or a range."
      examples={[
        {
          title: "Single date",
          preview: <SingleCalendar />,
          code: `const [date, setDate] = React.useState<Date>();

<Calendar mode="single" selected={date} onSelect={setDate} />`,
        },
        {
          title: "Date range",
          description: "Select a start and an end date.",
          preview: <RangeCalendarExample />,
          code: `const [range, setRange] = React.useState<{ from?: Date; to?: Date }>();

<Calendar mode="range" selected={range} onSelect={setRange} numberOfMonths={2} />`,
        },
        {
          title: "Multiple months",
          description: "Set numberOfMonths to show months side by side.",
          preview: (
            <Calendar numberOfMonths={2} className="rounded-2xl border" />
          ),
          code: `<Calendar numberOfMonths={2} />`,
        },
        {
          title: "Disabled dates",
          description: "Pass a date, array of dates, or matcher to disabled.",
          preview: (
            <Calendar
              mode="single"
              disabled={{ before: new Date() }}
              className="rounded-2xl border"
            />
          ),
          code: `// Disable all past dates
<Calendar mode="single" disabled={{ before: new Date() }} />`,
        },
        {
          title: "Multiple dates",
          description: "Click a day to add or remove it.",
          preview: <MultipleCalendar />,
          code: `const [dates, setDates] = React.useState<Date[]>([]);

<Calendar
  mode="multiple"
  selected={dates}
  onSelect={(value) => setDates(Array.isArray(value) ? value : [])}
/>
<p className="text-sm text-muted-foreground">Days selected: {dates.length}</p>`,
        },
        {
          title: "Weekdays only",
          description:
            "A function passed to disabled blocks Saturdays and Sundays.",
          preview: (
            <Calendar
              mode="single"
              disabled={(date) => date.getDay() === 0 || date.getDay() === 6}
              className="rounded-2xl border"
            />
          ),
          code: `<Calendar
  mode="single"
  disabled={(date) => date.getDay() === 0 || date.getDay() === 6}
/>`,
        },
        {
          title: "Date popover",
          description: "A button opens the calendar and shows the chosen date.",
          preview: <DatePopover />,
          code: `const [date, setDate] = React.useState<Date>();
const [open, setOpen] = React.useState(false);

<Popover open={open} onOpenChange={setOpen}>
  <Popover.Trigger asChild>
    <Button
      variant="outline"
      leftIcon={<CalendarDays />}
      className="w-56 justify-start"
    >
      {date ? (
        date.toLocaleDateString("en-US", {
          month: "long",
          day: "numeric",
          year: "numeric",
        })
      ) : (
        <span className="text-muted-foreground">Pick a date</span>
      )}
    </Button>
  </Popover.Trigger>
  <Popover.Content align="start" className="w-auto p-0">
    <Calendar
      mode="single"
      selected={date}
      onSelect={(value) => {
        if (value instanceof Date) {
          setDate(value);
          setOpen(false);
        }
      }}
    />
  </Popover.Content>
</Popover>`,
        },
      ]}
      props={[
        {
          name: "mode",
          type: '"single" | "multiple" | "range"',
          description: "Selection mode.",
          required: true,
        },
        {
          name: "selected",
          type: "Date | Date[] | DateRange",
          description: "Selected value (controlled).",
        },
        {
          name: "onSelect",
          type: "(value) => void",
          description: "Called when the selection changes.",
        },
        {
          name: "defaultMonth",
          type: "Date",
          description: "Month shown first.",
        },
        {
          name: "numberOfMonths",
          type: "number",
          description: "Months shown side by side.",
        },
        {
          name: "disabled",
          type: "Matcher | Matcher[]",
          description:
            "Unselectable dates: a date, {before/after} object, or function.",
        },
        {
          name: "showOutsideDays",
          type: "boolean",
          default: "true",
          description: "Show greyed-out days from adjacent months.",
        },
      ]}
    />
  );
}

function SingleCalendar() {
  const [date, setDate] = React.useState<Date>();
  return (
    <div className="flex flex-col items-center gap-3">
      <Calendar
        mode="single"
        selected={date}
        onSelect={(value) => setDate(value instanceof Date ? value : undefined)}
        className="rounded-2xl border"
      />
      {date && (
        <p className="text-sm text-muted-foreground">
          Selected:{" "}
          <span className="font-medium text-foreground">
            {date.toLocaleDateString("en-US", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </span>
        </p>
      )}
    </div>
  );
}

function RangeCalendarExample() {
  const [range, setRange] = React.useState<DateRange>();
  return (
    <div className="flex flex-col items-center gap-3">
      <Calendar
        mode="range"
        selected={range}
        onSelect={(value) =>
          setRange(
            value && !(value instanceof Date) && !Array.isArray(value)
              ? value
              : undefined,
          )
        }
        numberOfMonths={2}
        className="rounded-2xl border"
      />
      {range?.from && (
        <p className="text-sm text-muted-foreground">
          {range.from.toLocaleDateString("en-US")}
          {range.to ? ` → ${range.to.toLocaleDateString("en-US")}` : " → …"}
        </p>
      )}
    </div>
  );
}

function MultipleCalendar() {
  const [dates, setDates] = React.useState<Date[]>([]);
  return (
    <div className="flex flex-col items-center gap-3">
      <Calendar
        mode="multiple"
        selected={dates}
        onSelect={(value) => setDates(Array.isArray(value) ? value : [])}
        className="rounded-2xl border"
      />
      <p className="text-sm text-muted-foreground">
        Days selected: {dates.length}
      </p>
    </div>
  );
}

function DatePopover() {
  const [date, setDate] = React.useState<Date>();
  const [open, setOpen] = React.useState(false);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <Popover.Trigger asChild>
        <Button
          variant="outline"
          leftIcon={<CalendarDays />}
          className="w-56 justify-start"
        >
          {date ? (
            date.toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })
          ) : (
            <span className="text-muted-foreground">Pick a date</span>
          )}
        </Button>
      </Popover.Trigger>
      <Popover.Content align="start" className="w-auto p-0">
        <Calendar
          mode="single"
          selected={date}
          onSelect={(value) => {
            if (value instanceof Date) {
              setDate(value);
              setOpen(false);
            }
          }}
        />
      </Popover.Content>
    </Popover>
  );
}
