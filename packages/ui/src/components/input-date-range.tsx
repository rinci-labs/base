"use client";

import { cn } from "@rinci/utils";
import { ArrowRight, CalendarIcon } from "lucide-react";
import * as React from "react";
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
import { browserFieldProps, type FieldBrowserProps } from "./_field.js";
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
  segmentsToDate,
  stepSegmentValue,
  useGroupLabel,
} from "./input-date-shared.js";
import { Popover } from "./popover.js";

export interface InputDateRangeProps
  extends FieldBrowserProps, GroupLabelProps {
  /** Also links a `<label htmlFor>` with this id to the field. */
  id?: string;
  value?: DateRange | undefined;
  onChange?: (range: DateRange | undefined) => void;
  disabled?: boolean;
  error?: boolean;
  /** Show calendar picker button inside the input */
  withCalendar?: boolean;
  size?: FieldSize;
  /**
   * Date format controlling segment order and separator, applied to both the
   * "from" and "to" groups.
   * Tokens: MM (month), DD (day), YYYY (year).
   * @example "MM/DD/YYYY" | "DD/MM/YYYY" | "YYYY-MM-DD" | "DD-MM-YYYY"
   * @default "MM/DD/YYYY"
   */
  format?: string;
  className?: string;
}

type Group = "from" | "to";

function splitFlatId(flatId: string): { group: Group; key: SegKey } {
  const [group, key] = flatId.split(":") as [Group, SegKey];
  return { group, key };
}

const EMPTY_SEG: Record<SegKey, string> = { month: "", day: "", year: "" };

// refMap is always built from the same flatIds it's looked up with; this
// fallback keeps lookups total (no non-null assertion) without ever being hit.
const NOOP_REF: React.RefObject<HTMLInputElement | null> = { current: null };

export const InputDateRange = React.forwardRef<
  HTMLDivElement,
  InputDateRangeProps
>(function InputDateRange(
  {
    id,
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
    {
      ...(ariaLabel ? { "aria-label": ariaLabel } : {}),
      ...(ariaLabelledBy ? { "aria-labelledby": ariaLabelledBy } : {}),
    },
    "Date range input",
  );
  const { order, sep } = React.useMemo(() => parseFormat(format), [format]);
  const flatIds = React.useMemo(
    () => [
      ...order.map((key) => makeFlatId("from", key)),
      ...order.map((key) => makeFlatId("to", key)),
    ],
    [order],
  );

  const [fromSeg, setFromSeg] = React.useState(() =>
    value?.from && !Number.isNaN(value.from.getTime())
      ? dateToSegments(value.from)
      : EMPTY_SEG,
  );
  const [toSeg, setToSeg] = React.useState(() =>
    value?.to && !Number.isNaN(value.to.getTime())
      ? dateToSegments(value.to)
      : EMPTY_SEG,
  );
  const [active, setActive] = React.useState<string | null>(null);
  const [calOpen, setCalOpen] = React.useState(false);
  // The dates last sent through onChange, undefined for an incomplete side.
  // They come back as `value`, and syncing from them would wipe segments that
  // are still being typed.
  const emittedFromRef = React.useRef<{ time: number | undefined } | null>(
    null,
  );
  const emittedToRef = React.useRef<{ time: number | undefined } | null>(null);

  const fromRefs = {
    month: React.useRef<HTMLInputElement>(null),
    day: React.useRef<HTMLInputElement>(null),
    year: React.useRef<HTMLInputElement>(null),
  };
  const toRefs = {
    month: React.useRef<HTMLInputElement>(null),
    day: React.useRef<HTMLInputElement>(null),
    year: React.useRef<HTMLInputElement>(null),
  };
  const refMap: Record<string, React.RefObject<HTMLInputElement | null>> = {
    [makeFlatId("from", "month")]: fromRefs.month,
    [makeFlatId("from", "day")]: fromRefs.day,
    [makeFlatId("from", "year")]: fromRefs.year,
    [makeFlatId("to", "month")]: toRefs.month,
    [makeFlatId("to", "day")]: toRefs.day,
    [makeFlatId("to", "year")]: toRefs.year,
  };
  const { focus, focusNext, focusPrev } = createFocusController(
    flatIds,
    refMap,
  );

  React.useEffect(() => {
    const emitted = emittedFromRef.current;
    if (emitted && emitted.time === value?.from?.getTime()) return;
    emittedFromRef.current = null;
    if (!value?.from) {
      setFromSeg(EMPTY_SEG);
      return;
    }
    if (Number.isNaN(value.from.getTime())) return;
    const next = dateToSegments(value.from);
    setFromSeg((prev) =>
      prev.month === next.month &&
      prev.day === next.day &&
      prev.year === next.year
        ? prev
        : next,
    );
  }, [value?.from]);

  React.useEffect(() => {
    const emitted = emittedToRef.current;
    if (emitted && emitted.time === value?.to?.getTime()) return;
    emittedToRef.current = null;
    if (!value?.to) {
      setToSeg(EMPTY_SEG);
      return;
    }
    if (Number.isNaN(value.to.getTime())) return;
    const next = dateToSegments(value.to);
    setToSeg((prev) =>
      prev.month === next.month &&
      prev.day === next.day &&
      prev.year === next.year
        ? prev
        : next,
    );
  }, [value?.to]);

  const emit = (
    nextFrom: Record<SegKey, string>,
    nextTo: Record<SegKey, string>,
  ) => {
    const from = segmentsToDate(nextFrom);
    const to = segmentsToDate(nextTo);
    const next: DateRange = {};
    if (from) next.from = from;
    if (to) next.to = to;
    emittedFromRef.current = { time: from?.getTime() };
    emittedToRef.current = { time: to?.getTime() };
    onChange?.(Object.keys(next).length ? next : undefined);
  };

  const handleKeyDown = (
    flatId: string,
    key: SegKey,
    e: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    const { group } = splitFlatId(flatId);
    const seg = group === "from" ? fromSeg : toSeg;

    if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      if (browserProps.readOnly) return;
      const nextSeg = stepSegmentValue(seg, key, e.key === "ArrowUp" ? 1 : -1);
      if (group === "from") {
        setFromSeg(nextSeg);
        emit(nextSeg, toSeg);
      } else {
        setToSeg(nextSeg);
        emit(fromSeg, nextSeg);
      }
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
    flatId: string,
    key: SegKey,
    raw: string,
    insertedData?: string | null,
  ) => {
    if (browserProps.readOnly) return;
    const { group } = splitFlatId(flatId);
    const seg = group === "from" ? fromSeg : toSeg;
    const { seg: nextSeg, advance } = applySegmentDigits(
      seg,
      key,
      raw,
      insertedData,
    );
    if (group === "from") {
      setFromSeg(nextSeg);
      emit(nextSeg, toSeg);
    } else {
      setToSeg(nextSeg);
      emit(fromSeg, nextSeg);
    }
    if (advance) focusNext(flatId);
  };

  const handleCalendarRangeSelect = (range: DateRange | undefined) => {
    if (range?.from) setFromSeg(dateToSegments(range.from));
    if (range?.to) setToSeg(dateToSegments(range.to));
    onChange?.(range);
    // AriaRangeCalendar fires onSelect once per endpoint pick, only close once
    // both ends are chosen, otherwise the user can never pick the end date.
    if (range?.from && range?.to) setCalOpen(false);
  };

  const fromDate = segmentsToDate(fromSeg);
  const toDate = segmentsToDate(toSeg);

  return (
    <div
      ref={ref}
      id={id}
      role="group"
      {...groupLabel}
      aria-invalid={error || undefined}
      className={cn(
        FIELD_GROUP,
        // Wraps by its own width, not the viewport's: the field also sits in
        // popovers and filter columns that stay narrow on wide screens.
        "flex-wrap gap-x-1.5 gap-y-1 py-1",
        size === "sm" ? "min-h-8" : size === "lg" ? "min-h-11" : "min-h-9",
        FIELD_SIZE[size].padding,
        FIELD_SIZE[size].text,
        fieldErrorClass(error),
        error && FOCUS_RING_WITHIN_INVALID,
        disabled && "cursor-not-allowed opacity-50",
        className,
      )}
      onClick={createGroupClickFocusNearest(active, flatIds, refMap, focus)}
    >
      <div className="flex items-center">
        <SegmentGroup
          idPrefix="from"
          order={order}
          sep={sep}
          seg={fromSeg}
          active={active}
          disabled={disabled}
          size={size}
          getRef={(flatId) => refMap[flatId] ?? NOOP_REF}
          onChangeSeg={handleChange}
          onKeyDownSeg={handleKeyDown}
          onFocusSeg={setActive}
          onBlurSeg={() => setActive(null)}
          inputProps={browserFieldProps(browserProps, {
            autoComplete: "off",
            spellCheck: false,
          })}
        />
      </div>

      <div className="flex flex-1 items-center">
        <ArrowRight
          aria-hidden="true"
          className="mr-1.5 h-4 w-4 shrink-0 text-muted-foreground"
        />
        <SegmentGroup
          idPrefix="to"
          order={order}
          sep={sep}
          seg={toSeg}
          active={active}
          disabled={disabled}
          size={size}
          getRef={(flatId) => refMap[flatId] ?? NOOP_REF}
          onChangeSeg={handleChange}
          onKeyDownSeg={handleKeyDown}
          onFocusSeg={setActive}
          onBlurSeg={() => setActive(null)}
          inputProps={browserFieldProps(
            { ...browserProps, autoFocus: false },
            { autoComplete: "off", spellCheck: false },
          )}
        />

        {withCalendar && (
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
              <Calendar
                mode="range"
                numberOfMonths={2}
                selected={{
                  ...(fromDate ? { from: fromDate } : {}),
                  ...(toDate ? { to: toDate } : {}),
                }}
                onSelect={(next) => {
                  handleCalendarRangeSelect(
                    next && !(next instanceof Date) && !Array.isArray(next)
                      ? next
                      : undefined,
                  );
                }}
                defaultMonth={fromDate ?? new Date()}
                initialFocus
              />
            </Popover.Content>
          </Popover>
        )}
      </div>

      {name && (
        <>
          <input
            type="hidden"
            name={`${name}From`}
            form={browserProps.form}
            disabled={disabled}
            value={fromDate?.toISOString() ?? ""}
          />
          <input
            type="hidden"
            name={`${name}To`}
            form={browserProps.form}
            disabled={disabled}
            value={toDate?.toISOString() ?? ""}
          />
        </>
      )}
    </div>
  );
});
InputDateRange.displayName = "Input.DateRange";
