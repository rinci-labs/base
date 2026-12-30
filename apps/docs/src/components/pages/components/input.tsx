import {
  type DateRange,
  Input,
  InputCurrency,
  InputDate,
  Label,
} from "@rinci/ui";
import { Eye, EyeOff, Mail, Search } from "lucide-react";
import * as React from "react";
import { ComponentDoc } from "../../component-doc";

export function InputPage() {
  return (
    <ComponentDoc
      name="Input"
      description="Text field with element slots, plus date, currency and date-range variants."
      examples={[
        {
          title: "Default",
          description: "Pair with a Label using matching id and htmlFor.",
          preview: (
            <div className="w-full max-w-sm space-y-1.5">
              <Label htmlFor="email-demo">Email address</Label>
              <Input
                id="email-demo"
                type="email"
                placeholder="john@example.com"
              />
            </div>
          ),
          code: `<Label htmlFor="email">Email address</Label>
<Input id="email" type="email" placeholder="john@example.com" />`,
          centered: false,
        },
        {
          title: "With icons",
          description:
            "leftElement is decorative. rightElement can hold buttons or icons.",
          preview: (
            <div className="w-full max-w-sm space-y-3">
              <Input
                leftElement={<Search className="h-4 w-4" />}
                placeholder="Search…"
              />
              <Input
                placeholder="Enter email…"
                rightElement={<Mail className="h-4 w-4" />}
              />
            </div>
          ),
          code: `<Input
  leftElement={<Search className="h-4 w-4" />}
  placeholder="Search…"
/>
<Input
  placeholder="Enter email…"
  rightElement={<Mail className="h-4 w-4" />}
/>`,
          centered: false,
        },
        {
          title: "Password toggle",
          description: "rightElement can hold a button.",
          preview: (
            <div className="w-full max-w-sm space-y-1.5">
              <Label htmlFor="pw-demo">Password</Label>
              <PasswordInput />
            </div>
          ),
          code: `function PasswordInput() {
  const [show, setShow] = React.useState(false);
  return (
    <Input
      type={show ? "text" : "password"}
      placeholder="Enter password…"
      rightElement={
        <button
          type="button"
          aria-label={show ? "Hide password" : "Show password"}
          onClick={() => setShow((v) => !v)}
          className="text-muted-foreground hover:text-foreground transition-colors"
        >
          {show
            ? <EyeOff className="h-4 w-4" />
            : <Eye className="h-4 w-4" />
          }
        </button>
      }
    />
  );
}`,
          centered: false,
        },
        {
          title: "Error state",
          description: "Pass error for a destructive ring and aria-invalid.",
          preview: (
            <div className="w-full max-w-sm space-y-1.5">
              <Label htmlFor="err-demo" required>
                Email
              </Label>
              <Input id="err-demo" error defaultValue="not-an-email" />
              <p className="text-xs text-destructive">
                Enter a valid email address.
              </p>
            </div>
          ),
          code: `<Label htmlFor="email" required>Email</Label>
<Input id="email" error defaultValue="not-an-email" />
<p className="text-xs text-destructive">Enter a valid email address.</p>`,
          centered: false,
        },
        {
          title: "Disabled",
          description: "Non-interactive, shown at 50% opacity.",
          preview: (
            <div className="w-full max-w-sm space-y-1.5 opacity-50">
              <Label htmlFor="dis-demo" className="cursor-not-allowed">
                Username
              </Label>
              <Input id="dis-demo" disabled defaultValue="alice_johnson" />
            </div>
          ),
          code: `<div className="opacity-50">
  <Label htmlFor="username" className="cursor-not-allowed">Username</Label>
  <Input id="username" disabled defaultValue="alice_johnson" />
</div>`,
          centered: false,
        },
        {
          title: "Sizes",
          description: "size sets the height, padding and text scale.",
          preview: (
            <div className="w-full max-w-sm space-y-3">
              <Input
                size="sm"
                leftElement={<Search className="h-4 w-4" />}
                placeholder="Search invoices"
              />
              <Input
                leftElement={<Search className="h-4 w-4" />}
                placeholder="Search invoices"
              />
              <Input
                size="lg"
                leftElement={<Search className="h-4 w-4" />}
                placeholder="Search invoices"
              />
            </div>
          ),
          code: `<Input
  size="sm"
  leftElement={<Search className="h-4 w-4" />}
  placeholder="Search invoices"
/>
<Input
  leftElement={<Search className="h-4 w-4" />}
  placeholder="Search invoices"
/>
<Input
  size="lg"
  leftElement={<Search className="h-4 w-4" />}
  placeholder="Search invoices"
/>`,
          centered: false,
        },
        {
          title: "Date input",
          description:
            "Type or press ↑ ↓ in a segment. Press / or → to advance.",
          preview: <InputDate />,
          code: `<InputDate />`,
        },
        {
          title: "Day-first date",
          description: "DD/MM/YYYY, day first.",
          preview: <InputDate format="DD/MM/YYYY" />,
          code: `<InputDate format="DD/MM/YYYY" />`,
        },
        {
          title: "Dash-separated date",
          description: "DD-MM-YYYY, day first with dashes.",
          preview: <InputDate format="DD-MM-YYYY" />,
          code: `<InputDate format="DD-MM-YYYY" />`,
        },
        {
          title: "ISO date",
          description: "YYYY-MM-DD, the ISO 8601 format.",
          preview: <InputDate format="YYYY-MM-DD" />,
          code: `<InputDate format="YYYY-MM-DD" />`,
        },
        {
          title: "Date format switcher",
          description: "Segments reorder when the format changes.",
          preview: <FormatSwitcher />,
          code: `const FORMATS = ["MM/DD/YYYY", "DD/MM/YYYY", "YYYY-MM-DD", "DD-MM-YYYY"];
const [fmt, setFmt] = React.useState("MM/DD/YYYY");
const [date, setDate] = React.useState<Date>();

<div className="flex flex-col gap-3">
  <div className="flex flex-wrap gap-2">
    {FORMATS.map((f) => (
      <button key={f} onClick={() => setFmt(f)}
        className={fmt === f ? "font-bold underline" : "text-muted-foreground"}>
        {f}
      </button>
    ))}
  </div>
  <InputDate format={fmt} value={date} onChange={setDate} withCalendar />
</div>`,
        },
        {
          title: "Date with calendar",
          description:
            "withCalendar adds an icon that opens a date picker popover.",
          preview: <CalendarDateInput />,
          code: `const [date, setDate] = React.useState<Date>();

<InputDate withCalendar value={date} onChange={setDate} />`,
        },
        {
          title: "Controlled date",
          description: "Hold the date in state with value and onChange.",
          preview: <ControlledDateInput />,
          code: `const [date, setDate] = React.useState<Date>(new Date());

<InputDate value={date} onChange={setDate} />
{date && <p className="text-sm">{date.toLocaleDateString("en-US")}</p>}`,
        },
        {
          title: "Date with label",
          description: "Compose with Label for an accessible field.",
          preview: (
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="dob">Date of birth</Label>
              <InputDate id="dob" withCalendar />
            </div>
          ),
          code: `<div className="flex flex-col gap-1.5">
  <Label htmlFor="dob">Date of birth</Label>
  <InputDate id="dob" withCalendar />
</div>`,
        },
        {
          title: "Date error state",
          description: "Pass error for a red border and focus ring.",
          preview: (
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="dob-err">Date of birth</Label>
              <InputDate id="dob-err" error />
              <p className="text-xs text-destructive">
                Please enter a valid date.
              </p>
            </div>
          ),
          code: `<InputDate error />`,
        },
        {
          title: "Disabled date",
          description: "Dims the field and prevents interaction.",
          preview: <InputDate value={new Date(1990, 5, 15)} disabled />,
          code: `<InputDate value={new Date(1990, 5, 15)} disabled />`,
        },
        // ── InputCurrency ──────────────────────────────────────────
        {
          title: "Currency input",
          description:
            "Defaults to USD. The flag button opens the currency selector.",
          preview: (
            <div className="w-full max-w-xs">
              <InputCurrency />
            </div>
          ),
          code: `<InputCurrency />`,
          centered: false,
        },
        {
          title: "Controlled currency",
          description:
            "Hold amount and currency in state with value and onChange.",
          preview: <CurrencyControlled />,
          code: `const [val, setVal] = React.useState({ amount: 1234.5, currency: "EUR" });

<InputCurrency value={val} onChange={setVal} />`,
          centered: false,
        },
        {
          title: "Currency with label",
          description: "Match the Label htmlFor to the input id.",
          preview: (
            <div className="w-full max-w-xs space-y-1.5">
              <Label htmlFor="price-demo">Price</Label>
              <InputCurrency id="price-demo" />
            </div>
          ),
          code: `<Label htmlFor="price">Price</Label>
<InputCurrency id="price" />`,
          centered: false,
        },
        {
          title: "Currency error state",
          description: "Pass error for a destructive border and focus ring.",
          preview: (
            <div className="w-full max-w-xs space-y-1.5">
              <Label htmlFor="price-err" required>
                Amount
              </Label>
              <InputCurrency id="price-err" error />
              <p className="text-xs text-destructive">
                Please enter a valid amount.
              </p>
            </div>
          ),
          code: `<Label htmlFor="price" required>Amount</Label>
<InputCurrency id="price" error />
<p className="text-xs text-destructive">Please enter a valid amount.</p>`,
          centered: false,
        },
        {
          title: "Currency selector modes",
          description:
            'currencySelector can be "editable", "readonly" (static badge) or "hidden".',
          preview: (
            <div className="w-full max-w-xs space-y-2">
              <InputCurrency
                value={{ amount: 100000, currency: "IDR" }}
                currencySelector="readonly"
              />
              <InputCurrency
                value={{ amount: 100000, currency: "IDR" }}
                currencySelector="hidden"
              />
            </div>
          ),
          code: `<InputCurrency currencySelector="readonly" />
<InputCurrency currencySelector="hidden" />`,
          centered: false,
        },
        {
          title: "Disabled currency",
          description: "Disables the amount input and the currency selector.",
          preview: (
            <div className="w-full max-w-xs">
              <InputCurrency
                value={{ amount: 9999, currency: "GBP" }}
                disabled
              />
            </div>
          ),
          code: `<InputCurrency value={{ amount: 9999, currency: "GBP" }} disabled />`,
          centered: false,
        },
        // ── InputDate range ─────────────────────────────────────────
        {
          title: "Date range",
          description:
            "range turns InputDate into from and to date groups in one field. Arrow keys and Backspace cross between them.",
          preview: <InputDate range />,
          code: `<InputDate range />`,
        },
        {
          title: "Range with calendar",
          description:
            "withCalendar adds an icon that opens a two-month range picker.",
          preview: <CalendarDateRangeInput />,
          code: `const [range, setRange] = React.useState<DateRange>();

<InputDate range withCalendar value={range} onChange={setRange} />`,
        },
        {
          title: "Controlled range",
          description: "Hold the range in state with value and onChange.",
          preview: <ControlledDateRangeInput />,
          code: `const [range, setRange] = React.useState<DateRange>();

<InputDate range value={range} onChange={setRange} />`,
        },
        {
          title: "Range with label",
          description: "Compose with Label for an accessible field.",
          preview: (
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="stay">Stay dates</Label>
              <InputDate range id="stay" withCalendar />
            </div>
          ),
          code: `<div className="flex flex-col gap-1.5">
  <Label htmlFor="stay">Stay dates</Label>
  <InputDate range id="stay" withCalendar />
</div>`,
        },
        {
          title: "Range sizes",
          description: 'size accepts "sm", "default" or "lg".',
          preview: (
            <div className="flex flex-col items-start gap-2">
              <InputDate range size="sm" />
              <InputDate range size="default" />
              <InputDate range size="lg" />
            </div>
          ),
          code: `<InputDate range size="sm" />
<InputDate range size="default" />
<InputDate range size="lg" />`,
        },
        {
          title: "Range error state",
          description: "Pass error for a red border and focus ring.",
          preview: (
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="stay-err">Stay dates</Label>
              <InputDate range id="stay-err" error />
              <p className="text-xs text-destructive">
                Please enter a valid date range.
              </p>
            </div>
          ),
          code: `<InputDate range error />`,
        },
        {
          title: "Disabled range",
          description: "Dims the field and prevents interaction.",
          preview: (
            <InputDate
              range
              value={{ from: new Date(2026, 5, 1), to: new Date(2026, 5, 8) }}
              disabled
            />
          ),
          code: `<InputDate range value={{ from: fromDate, to: toDate }} disabled />`,
        },
      ]}
      props={[
        {
          name: "leftElement",
          type: "ReactNode",
          description:
            "Non-interactive content for the left slot, such as an icon.",
        },
        {
          name: "rightElement",
          type: "ReactNode",
          description: "Content for the right slot. Buttons are supported.",
        },
        {
          name: "error",
          type: "boolean",
          default: "false",
          description: "Adds a destructive ring and sets aria-invalid.",
        },
        {
          name: "disabled",
          type: "boolean",
          default: "false",
          description:
            "Prevents interaction. Shown at 50% opacity with a not-allowed cursor.",
        },
        {
          name: "type",
          type: "string",
          default: '"text"',
          description: "HTML input type, such as email, password or number.",
        },
        {
          name: "InputDate: format",
          type: "string",
          default: '"MM/DD/YYYY"',
          description:
            'Segment order and separator, for example "DD/MM/YYYY" or "YYYY-MM-DD".',
        },
        {
          name: "InputDate: value",
          type: "Date",
          description: "Controlled date value.",
        },
        {
          name: "InputDate: onChange",
          type: "(date: Date | undefined) => void",
          description:
            "Called with a valid date, or undefined when incomplete.",
        },
        {
          name: "InputDate: withCalendar",
          type: "boolean",
          default: "false",
          description:
            "Adds a calendar button that opens a date picker popover.",
        },
        {
          name: "InputDate: disabled",
          type: "boolean",
          description: "Disables all segments and the calendar button.",
        },
        {
          name: "InputDate: error",
          type: "boolean",
          description: "Adds a destructive border and focus ring.",
        },
        {
          name: "InputDate: size",
          type: '"sm" | "default" | "lg"',
          default: '"default"',
          description: "Field height, padding and text size.",
        },
        {
          name: "InputCurrency: value",
          type: "{ amount: number | null; currency: string }",
          description: "Controlled amount and ISO currency code.",
        },
        {
          name: "InputCurrency: onChange",
          type: "(value: { amount: number | null; currency: string }) => void",
          description: "Called on each amount keystroke and currency change.",
        },
        {
          name: "InputCurrency: defaultCurrency",
          type: "string",
          default: '"USD"',
          description:
            "Initial currency when uncontrolled. Ignored when value is set.",
        },
        {
          name: "InputCurrency: renderFlag",
          type: "(countryCode: string, currency: CurrencyDef) => ReactNode",
          default: "<CurrencyFlagEmoji /> (emoji flag, code badge when none)",
          description: "Renders the flag from an ISO alpha-2 country code.",
        },
        {
          name: "InputCurrency: currencies",
          type: "CurrencyDef[]",
          description:
            "Replaces the built-in list. popular: true adds an entry to Popular.",
        },
        {
          name: "InputCurrency: placeholder",
          type: "string",
          default: '"0.00"',
          description: "Placeholder for the empty amount field.",
        },
        {
          name: "InputCurrency: currencySelector",
          type: '"editable" | "readonly" | "hidden"',
          default: '"editable"',
          description:
            '"editable" opens a dropdown, "readonly" shows a static badge, "hidden" removes the selector.',
        },
        {
          name: "InputCurrency: error",
          type: "boolean",
          default: "false",
          description:
            "Adds a destructive border and focus ring, and sets aria-invalid.",
        },
        {
          name: "InputCurrency: disabled",
          type: "boolean",
          default: "false",
          description: "Disables the amount input and the currency selector.",
        },
        {
          name: "InputCurrency: size",
          type: '"sm" | "default" | "lg"',
          default: '"default"',
          description: "Field height, padding and text size.",
        },
        {
          name: "InputDate: range",
          type: "boolean",
          default: "false",
          description:
            "Edit a from and to date. value and onChange then use DateRange, and name posts as nameFrom and nameTo.",
        },
        {
          name: "InputDate range: value",
          type: "DateRange",
          description:
            "Controlled from and to dates, the same type as Calendar range mode.",
        },
        {
          name: "InputDate range: onChange",
          type: "(range: DateRange | undefined) => void",
          description:
            "Called as segments complete. Reports a partial range until both ends are set.",
        },
        {
          name: "InputDate range: format",
          type: "string",
          default: '"MM/DD/YYYY"',
          description: "Same tokens as InputDate, applied to both groups.",
        },
        {
          name: "InputDate range: withCalendar",
          type: "boolean",
          default: "false",
          description:
            "Adds a calendar button that opens a two-month range picker.",
        },
        {
          name: "InputDate range: disabled",
          type: "boolean",
          description: "Disables all segments and the calendar button.",
        },
        {
          name: "InputDate range: error",
          type: "boolean",
          description: "Adds a destructive border and focus ring.",
        },
        {
          name: "InputDate range: size",
          type: '"sm" | "default" | "lg"',
          default: '"default"',
          description: "Field height, padding and text size.",
        },
      ]}
    />
  );
}

function PasswordInput() {
  const [show, setShow] = React.useState(false);
  return (
    <Input
      id="pw-demo"
      type={show ? "text" : "password"}
      placeholder="Enter password…"
      rightElement={
        <button
          type="button"
          aria-label={show ? "Hide password" : "Show password"}
          onClick={() => setShow((v) => !v)}
          className="text-muted-foreground hover:text-foreground transition-colors"
        >
          {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      }
    />
  );
}

// ── InputDate Demos ─────────────────────────────────────────────────────────

const FORMATS = [
  "MM/DD/YYYY",
  "DD/MM/YYYY",
  "YYYY-MM-DD",
  "DD-MM-YYYY",
] as const;

function FormatSwitcher() {
  const [fmt, setFmt] = React.useState<string>("MM/DD/YYYY");
  const [date, setDate] = React.useState<Date | undefined>();
  return (
    <div className="flex flex-col gap-3 w-full max-w-xs">
      <div className="flex flex-wrap gap-1.5">
        {FORMATS.map((f) => (
          <button
            key={f}
            onClick={() => setFmt(f)}
            className={
              fmt === f
                ? "rounded-md bg-primary px-2 py-1 text-xs font-medium text-primary-foreground"
                : "rounded-md border px-2 py-1 text-xs text-muted-foreground hover:bg-accent"
            }
          >
            {f}
          </button>
        ))}
      </div>
      <InputDate format={fmt} value={date} onChange={setDate} withCalendar />
      {date && (
        <p className="text-xs text-muted-foreground">
          {date.toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "long",
            year: "numeric",
          })}
        </p>
      )}
    </div>
  );
}

function CalendarDateInput() {
  const [date, setDate] = React.useState<Date | undefined>();
  return (
    <div className="flex flex-col gap-2 items-start">
      <InputDate withCalendar value={date} onChange={setDate} />
      <p className="text-sm text-muted-foreground">
        {date
          ? date.toLocaleDateString("en-US", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })
          : "No date selected"}
      </p>
    </div>
  );
}

function ControlledDateInput() {
  const [date, setDate] = React.useState<Date | undefined>(new Date());
  return (
    <div className="flex flex-col gap-2 items-center">
      <InputDate value={date} onChange={setDate} />
      <p className="text-sm text-muted-foreground">
        {date ? (
          <>
            Selected:{" "}
            <span className="font-medium text-foreground">
              {date.toLocaleDateString("en-US", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
          </>
        ) : (
          "No date selected"
        )}
      </p>
    </div>
  );
}

// ── InputDate range Demos ─────────────────────────────────────────────────────

function CalendarDateRangeInput() {
  const [range, setRange] = React.useState<DateRange | undefined>();
  return (
    <div className="flex flex-col items-start gap-2">
      <InputDate range withCalendar value={range} onChange={setRange} />
      <p className="text-sm text-muted-foreground">
        {range?.from
          ? `${range.from.toLocaleDateString("en-US")} – ${
              range.to ? range.to.toLocaleDateString("en-US") : "…"
            }`
          : "No range selected"}
      </p>
    </div>
  );
}

function ControlledDateRangeInput() {
  const [range, setRange] = React.useState<DateRange | undefined>({
    from: new Date(2026, 5, 1),
    to: new Date(2026, 5, 8),
  });
  return (
    <div className="flex flex-col items-center gap-2">
      <InputDate range value={range} onChange={setRange} />
      <p className="text-sm text-muted-foreground">
        {range?.from ? (
          <>
            Selected:{" "}
            <span className="font-medium text-foreground">
              {range.from.toLocaleDateString("en-US")} –{" "}
              {range.to ? range.to.toLocaleDateString("en-US") : "…"}
            </span>
          </>
        ) : (
          "No range selected"
        )}
      </p>
    </div>
  );
}

// ── InputCurrency Demos ──────────────────────────────────────────────────────

function CurrencyControlled() {
  const [val, setVal] = React.useState({
    amount: 1234.5 as number | null,
    currency: "EUR",
  });
  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <InputCurrency value={val} onChange={setVal} />
      {val.amount !== null && (
        <p className="text-sm text-muted-foreground">
          {val.currency}{" "}
          <span className="font-medium text-foreground tabular-nums">
            {val.amount.toLocaleString("en-US", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </span>
        </p>
      )}
    </div>
  );
}
