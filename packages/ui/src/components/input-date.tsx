"use client";

import { cn } from "@rinci/utils";
import { ArrowRight, CalendarIcon } from "lucide-react";
import * as React from "react";
import { browserFieldProps, type FieldBrowserProps } from "./_field.js";
import { MOTION_INTERACTIVE } from "./_motion.js";
import {
  FIELD_GROUP,
  FIELD_SIZE,
  type FieldSize,
  FOCUS_RING,
  FOCUS_RING_WITHIN_INVALID,
  fieldErrorClass,
} from "./_styles.js";
import { Calendar, type DateRange } from "./calendar.js";
import {
  applySegmentDigits,
  createFocusController,
  createGroupClickFocusNearest,
  dateToSegments,
  type GroupLabelProps,
  makeFlatId,
  parseFormat,
  type SegKey,
  SegmentGroup,
  type Segments,
  segmentsToDate,
  stepSegmentValue,
  useGroupLabel,
} from "./input-date-shared.js";
import { Popover } from "./popover.js";

interface InputDateFieldProps extends FieldBrowserProps, GroupLabelProps {
  /** Also links a `<label htmlFor>` with this id to the field. */
  id?: string;
  disabled?: boolean;
  error?: boolean;
  /** Show calendar picker button inside the input */
  withCalendar?: boolean;
  size?: FieldSize;
  /**
   * Date format controlling segment order and separator, applied to both the
   * "from" and "to" groups of a range.
   * Tokens: MM (month), DD (day), YYYY (year).
   * @example "MM/DD/YYYY" | "DD/MM/YYYY" | "YYYY-MM-DD" | "DD-MM-YYYY"
   * @default "MM/DD/YYYY"
   */
  format?: string;
  className?: string;
}

/** A single date. With `name`, posts the ISO date through one hidden input. */
export interface InputDateProps extends InputDateFieldProps {
  range?: false;
  value?: Date | undefined;
  onChange?: (date: Date | undefined) => void;
}

/**
 * A "from" and "to" date in one field. With `name`, posts the ISO dates
 * through hidden inputs named `${name}From` and `${name}To`.
 */
export interface InputDateRangeModeProps extends InputDateFieldProps {
  range: true;
  value?: DateRange | undefined;
  /** Reports a partial range until both ends are set. */
  onChange?: (range: DateRange | undefined) => void;
}

type InputDateAnyProps = InputDateProps | InputDateRangeModeProps;

const EMPTY_SEG: Segments = { month: "", day: "", year: "" };
const SINGLE_PREFIXES = [""];
const RANGE_PREFIXES = ["from", "to"];
const SEG_KEYS: SegKey[] = ["month", "day", "year"];

// Never hit: refMap is built from the same flatIds; keeps lookups total.
const NOOP_REF: React.RefObject<HTMLInputElement | null> = { current: null };

/** Segment state for one date group, kept in sync with its `value` date. */
function useDateSegments(date: Date | undefined) {
  const [seg, setSeg] = React.useState(() =>
    date && !Number.isNaN(date.getTime()) ? dateToSegments(date) : EMPTY_SEG,
  );
  // The date last sent through onChange. It comes back as `value`, and
  // syncing from it would wipe segments that are still being typed.
  const emittedRef = React.useRef<{ time: number | undefined } | null>(null);
  const refs = {
    month: React.useRef<HTMLInputElement>(null),
    day: React.useRef<HTMLInputElement>(null),
    year: React.useRef<HTMLInputElement>(null),
  };

  React.useEffect(() => {
    if (emittedRef.current && emittedRef.current.time === date?.getTime()) {
      return;
    }
    emittedRef.current = null;
    if (!date) {
      setSeg(EMPTY_SEG);
      return;
    }
    if (Number.isNaN(date.getTime())) return;
    const next = dateToSegments(date);
    setSeg((prev) =>
      prev.month === next.month &&
      prev.day === next.day &&
      prev.year === next.year
        ? prev
        : next,
    );
  }, [date]);

  return { seg, setSeg, emittedRef, refs };
}

const InputDate = React.forwardRef<HTMLDivElement, InputDateAnyProps>(
  function InputDate(
    {
      id,
      range,
      value,
      onChange,
      disabled,
      error,
      withCalendar = false,
      size = "default",
      format = "MM/DD/YYYY",
      className,
      name,
      "aria-label": ariaLabel,
      "aria-labelledby": ariaLabelledBy,
      ...browserProps
    },
    ref,
  ) {
    const groupLabel = useGroupLabel(
      id,
      ariaLabel,
      ariaLabelledBy,
      range ? "Date range input" : "Date input",
    );
    const { order, sep } = React.useMemo(() => parseFormat(format), [format]);
    const prefixes = range ? RANGE_PREFIXES : SINGLE_PREFIXES;
    const flatIds = React.useMemo(
      () => prefixes.flatMap((p) => order.map((key) => makeFlatId(p, key))),
      [prefixes, order],
    );

    const first = useDateSegments(range ? value?.from : value);
    const second = useDateSegments(range ? value?.to : undefined);
    const sides = range ? [first, second] : [first];
    const [active, setActive] = React.useState<string | null>(null);
    const [calOpen, setCalOpen] = React.useState(false);
    const prevFormatRef = React.useRef(format);

    const refMap: Record<string, React.RefObject<HTMLInputElement | null>> = {};
    sides.forEach((side, i) => {
      for (const key of SEG_KEYS) {
        refMap[makeFlatId(prefixes[i] ?? "", key)] = side.refs[key];
      }
    });
    const { focus, focusNext, focusPrev } = createFocusController(
      flatIds,
      refMap,
    );

    const update = (i: number, next: Segments) => {
      sides[i]?.setSeg(next);
      const dates = sides.map((side, j) => {
        const date = segmentsToDate(j === i ? next : side.seg);
        side.emittedRef.current = { time: date?.getTime() };
        return date;
      });
      if (range) {
        const [from, to] = dates;
        const nextRange: DateRange = {};
        if (from) nextRange.from = from;
        if (to) nextRange.to = to;
        onChange?.(Object.keys(nextRange).length ? nextRange : undefined);
      } else {
        onChange?.(dates[0]);
      }
    };

    // Refocus only on a real format change while active, so offscreen
    // instances never steal focus and scroll the page.
    React.useEffect(() => {
      if (prevFormatRef.current === format) return;
      prevFormatRef.current = format;
      if (!active || disabled) return;
      const target = flatIds.includes(active) ? active : flatIds[0];
      if (target) focus(target);
    }, [active, disabled, format, flatIds, focus]);

    const handleKeyDown = (
      i: number,
      flatId: string,
      key: SegKey,
      e: React.KeyboardEvent<HTMLInputElement>,
    ) => {
      const seg = sides[i]?.seg ?? EMPTY_SEG;
      if (e.key === "ArrowUp" || e.key === "ArrowDown") {
        e.preventDefault();
        if (browserProps.readOnly) return;
        update(i, stepSegmentValue(seg, key, e.key === "ArrowUp" ? 1 : -1));
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        focusPrev(flatId);
      }
      if (e.key === "ArrowRight" || e.key === sep) {
        e.preventDefault();
        focusNext(flatId);
      }
      if (e.key === "Backspace" && !seg[key]) focusPrev(flatId);
    };

    const handleChange = (
      i: number,
      flatId: string,
      key: SegKey,
      raw: string,
      insertedData?: string | null,
    ) => {
      if (browserProps.readOnly) return;
      const { seg: next, advance } = applySegmentDigits(
        sides[i]?.seg ?? EMPTY_SEG,
        key,
        raw,
        insertedData,
      );
      update(i, next);
      if (advance) focusNext(flatId);
    };

    const dates = sides.map((side) => segmentsToDate(side.seg));
    const [firstDate, secondDate] = dates;
    const defaultMonth = firstDate ?? new Date();
    const inputProps = browserFieldProps(browserProps, {
      autoComplete: "off",
      spellCheck: false,
    });

    const renderGroup = (i: number) => (
      <SegmentGroup
        idPrefix={prefixes[i] ?? ""}
        order={order}
        sep={sep}
        seg={sides[i]?.seg ?? EMPTY_SEG}
        active={active}
        disabled={disabled}
        size={size}
        getRef={(flatId) => refMap[flatId] ?? NOOP_REF}
        onChangeSeg={(flatId, key, raw, insertedData) =>
          handleChange(i, flatId, key, raw, insertedData)
        }
        onKeyDownSeg={(flatId, key, e) => handleKeyDown(i, flatId, key, e)}
        onFocusSeg={setActive}
        onBlurSeg={() => setActive(null)}
        inputProps={i > 0 ? { ...inputProps, autoFocus: false } : inputProps}
      />
    );

    const calendar = withCalendar && (
      <Popover open={calOpen} onOpenChange={setCalOpen}>
        <Popover.Trigger asChild>
          <button
            type="button"
            disabled={disabled || browserProps.readOnly}
            aria-label="Open calendar"
            aria-haspopup="dialog"
            aria-expanded={calOpen}
            className={cn(
              "ml-auto flex items-center justify-center rounded-md p-0.5",
              "text-muted-foreground",
              MOTION_INTERACTIVE,
              "hover:bg-accent hover:text-foreground",
              FOCUS_RING,
              "disabled:pointer-events-none",
            )}
          >
            <CalendarIcon className="h-4 w-4" aria-hidden="true" />
          </button>
        </Popover.Trigger>

        <Popover.Content
          align="end"
          sideOffset={6}
          className="rounded-xl p-0 shadow-xl"
        >
          {range ? (
            <Calendar
              mode="range"
              numberOfMonths={2}
              selected={{
                ...(firstDate ? { from: firstDate } : {}),
                ...(secondDate ? { to: secondDate } : {}),
              }}
              onSelect={(next) => {
                const picked =
                  next && !(next instanceof Date) && !Array.isArray(next)
                    ? next
                    : undefined;
                if (picked?.from) first.setSeg(dateToSegments(picked.from));
                if (picked?.to) second.setSeg(dateToSegments(picked.to));
                onChange?.(picked);
                // onSelect fires per endpoint; close only once both are picked.
                if (picked?.from && picked.to) setCalOpen(false);
              }}
              defaultMonth={defaultMonth}
              initialFocus
            />
          ) : (
            <Calendar
              mode="single"
              {...(firstDate ? { selected: firstDate } : {})}
              onSelect={(next) => {
                if (next instanceof Date) {
                  first.setSeg(dateToSegments(next));
                  onChange?.(next);
                }
                setCalOpen(false);
              }}
              defaultMonth={defaultMonth}
              initialFocus
            />
          )}
        </Popover.Content>
      </Popover>
    );

    return (
      <div
        ref={ref}
        id={id}
        role="group"
        {...groupLabel}
        aria-invalid={error || undefined}
        className={cn(
          FIELD_GROUP,
          range
            ? [
                // Wraps by its own width, not the viewport's: it also sits in narrow popovers.
                "flex-wrap gap-x-1.5 gap-y-1 py-1",
                size === "sm"
                  ? "min-h-8"
                  : size === "lg"
                    ? "min-h-11"
                    : "min-h-9",
              ]
            : FIELD_SIZE[size].height,
          FIELD_SIZE[size].padding,
          FIELD_SIZE[size].text,
          fieldErrorClass(error),
          error && FOCUS_RING_WITHIN_INVALID,
          disabled && "cursor-not-allowed opacity-50",
          className,
        )}
        onClick={createGroupClickFocusNearest(active, flatIds, refMap, focus)}
      >
        {range ? (
          <>
            <div className="flex items-center">{renderGroup(0)}</div>
            <div className="flex flex-1 items-center">
              <ArrowRight
                aria-hidden="true"
                className="mr-1.5 h-4 w-4 shrink-0 text-muted-foreground"
              />
              {renderGroup(1)}
              {calendar}
            </div>
          </>
        ) : (
          <>
            {renderGroup(0)}
            {calendar}
          </>
        )}

        {name &&
          dates.map((date, i) => (
            <input
              key={prefixes[i]}
              type="hidden"
              name={range ? `${name}${i ? "To" : "From"}` : name}
              form={browserProps.form}
              disabled={disabled}
              value={date?.toISOString() ?? ""}
            />
          ))}
      </div>
    );
  },
);
InputDate.displayName = "Input.Date";

export { InputDate };
