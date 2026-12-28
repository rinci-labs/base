"use client";

import { cn } from "@rinci/utils";
import {
  CalendarDate,
  DateFormatter,
  type DateValue,
  getDayOfWeek,
  getLocalTimeZone,
  isSameMonth,
} from "@internationalized/date";
import { ChevronLeft, ChevronRight } from "lucide-react";
import * as React from "react";
import {
  Calendar as AriaCalendar,
  RangeCalendar as AriaRangeCalendar,
  Button,
  CalendarCell,
  CalendarGrid,
  CalendarGridBody,
  CalendarGridHeader,
  CalendarHeaderCell,
  CalendarStateContext,
  RangeCalendarStateContext,
  Text,
  useLocale,
} from "react-aria-components";
import { MOTION_INTERACTIVE } from "./_motion.js";
import { FOCUS_RING, ICON_BUTTON } from "./_styles.js";

type CalendarMode = "single" | "multiple" | "range";

type Matcher =
  | Date
  | Date[]
  | { before?: Date; after?: Date }
  | ((date: Date) => boolean);

export interface DateRange {
  from?: Date;
  to?: Date;
}

export interface CalendarProps {
  mode?: CalendarMode;
  selected?: Date | Date[] | DateRange | undefined;
  onSelect?: (value: Date | Date[] | DateRange | undefined) => void;
  className?: string;
  numberOfMonths?: number;
  defaultMonth?: Date;
  month?: Date;
  onMonthChange?: (month: Date) => void;
  showOutsideDays?: boolean;
  disabled?: Matcher | Matcher[];
  initialFocus?: boolean;
  errorMessage?: string;
}

function toDateValue(date?: Date) {
  if (!date || Number.isNaN(date.getTime())) return undefined;
  return new CalendarDate(
    date.getFullYear(),
    date.getMonth() + 1,
    date.getDate(),
  );
}

function toJsDate(value: DateValue | null | undefined) {
  if (!value) return undefined;
  return value.toDate(getLocalTimeZone());
}

function isSameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function isSameJsMonth(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth();
}

function normalizeMatchers(disabled?: Matcher | Matcher[]) {
  if (!disabled) return [] as Matcher[];
  return Array.isArray(disabled) ? disabled : [disabled];
}

function isUnavailableByMatcher(date: Date, matcher: Matcher) {
  if (typeof matcher === "function") return matcher(date);
  if (matcher instanceof Date) return isSameDay(date, matcher);
  if (Array.isArray(matcher))
    return matcher.some((item) => isSameDay(date, item));

  // Days are compared at midnight, so a time in `before` must not exclude its own day.
  if (
    matcher.before &&
    date < matcher.before &&
    !isSameDay(date, matcher.before)
  )
    return true;
  if (matcher.after && date > matcher.after) return true;
  return false;
}

/**
 * The visible month or month range. React Aria's own heading formats a range
 * with Intl's range formatter, whose spacing differs between Node and
 * browsers, so server-rendered markup would not match on hydration. Each
 * month is formatted on its own here and joined with plain spaces.
 */
function CalendarHeading() {
  const { locale } = useLocale();
  const single = React.useContext(CalendarStateContext);
  const range = React.useContext(RangeCalendarStateContext);
  const visible = (single ?? range)?.visibleRange;

  const label = React.useMemo(() => {
    if (!visible) return "";
    const format = new DateFormatter(locale, {
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    });
    const start = format.format(visible.start.toDate("UTC"));
    if (
      visible.start.month === visible.end.month &&
      visible.start.year === visible.end.year
    ) {
      return start;
    }
    return `${start} - ${format.format(visible.end.toDate("UTC"))}`;
  }, [locale, visible]);

  return (
    <h2
      aria-hidden="true"
      className="mx-2 flex-1 text-center text-sm font-semibold text-foreground"
    >
      {label}
    </h2>
  );
}

function CalendarHeader() {
  const { direction } = useLocale();

  return (
    <header className="flex items-center gap-1 pb-3 px-1">
      <Button slot="previous" className={ICON_BUTTON}>
        {direction === "rtl" ? (
          <ChevronRight aria-hidden className="h-4 w-4" />
        ) : (
          <ChevronLeft aria-hidden className="h-4 w-4" />
        )}
      </Button>

      <CalendarHeading />

      <Button slot="next" className={ICON_BUTTON}>
        {direction === "rtl" ? (
          <ChevronLeft aria-hidden className="h-4 w-4" />
        ) : (
          <ChevronRight aria-hidden className="h-4 w-4" />
        )}
      </Button>
    </header>
  );
}

function createCellClassName(
  mode: CalendarMode,
  selectedDates: Date[],
  locale: string,
) {
  return (renderProps: unknown) => {
    const state = renderProps as {
      date: DateValue;
      isSelected?: boolean;
      isDisabled?: boolean;
      isOutsideMonth?: boolean;
      isUnavailable?: boolean;
      isInvalid?: boolean;
      isSelectionStart?: boolean;
      isSelectionEnd?: boolean;
    };

    const date = toJsDate(state.date);
    const isMultiSelected =
      mode === "multiple" &&
      !!date &&
      selectedDates.some((item) => isSameDay(item, date));

    // React Aria's own per-cell isSelected already reflects the live range
    // selection (controlled or uncontrolled, including drag/hover preview),
    // deriving this from an externally-passed selectedRange instead meant the
    // in-between fill silently never appeared for uncontrolled usage, since
    // nothing fed a value back down for it to compare against.
    const isRangeSelected =
      mode === "range" && !!state.isSelected && !state.isOutsideMonth;

    // Counted from the locale's first day of the week, which is not always Sunday.
    const dayOfWeek = getDayOfWeek(state.date, locale);
    const isWeekStart = dayOfWeek === 0;
    const isWeekEnd = dayOfWeek === 6;

    const isRangeStart =
      mode === "range" && !!state.isSelectionStart && !state.isOutsideMonth;
    const isRangeEnd =
      mode === "range" && !!state.isSelectionEnd && !state.isOutsideMonth;
    const isSingleDayRange = isRangeStart && isRangeEnd;
    const isRangeMiddle =
      mode === "range" && isRangeSelected && !isRangeStart && !isRangeEnd;

    const selected =
      mode === "multiple"
        ? isMultiSelected
        : mode === "range"
          ? isRangeSelected
          : !!state.isSelected;

    return cn(
      "relative mx-auto flex h-9 w-full max-w-9 items-center justify-center rounded-md text-sm font-medium outline-none",
      MOTION_INTERACTIVE,
      FOCUS_RING,
      state.isOutsideMonth && "text-muted-foreground opacity-50",
      (state.isDisabled || state.isUnavailable) &&
        "text-muted-foreground opacity-50",
      !selected &&
        "data-[hovered]:bg-accent data-[hovered]:text-accent-foreground",
      state.isInvalid && "text-destructive",

      mode !== "range" &&
        selected &&
        "bg-foreground text-background data-[hovered]:bg-foreground/90",

      isRangeMiddle &&
        "max-w-none rounded-none bg-primary/25 text-foreground data-[hovered]:bg-primary/30",
      isRangeMiddle && isWeekStart && "rounded-s-full",
      isRangeMiddle && isWeekEnd && "rounded-e-full",

      // The cell fills its column and draws the round end in `before` and the
      // band in `after`, so the band has no gaps when the columns are wide.
      (isRangeStart || isRangeEnd) && [
        "isolate max-w-none rounded-full text-primary-foreground",
        "before:pointer-events-none before:absolute before:inset-y-0 before:left-1/2 before:-z-10 before:w-full before:max-w-9 before:-translate-x-1/2 before:rounded-full before:bg-primary before:shadow-sm",
        "data-[hovered]:bg-transparent data-[hovered]:text-primary-foreground data-[hovered]:before:bg-primary/90",
      ],

      (isRangeStart || isRangeEnd) &&
        !isSingleDayRange &&
        "after:pointer-events-none after:absolute after:inset-y-0 after:-z-20 after:bg-primary/25",
      isRangeStart && !isSingleDayRange && "after:start-1/2 after:end-0",
      isRangeEnd && !isSingleDayRange && "after:start-0 after:end-1/2",
    );
  };
}

function CalendarGridView({
  months,
  mode,
  selectedDates,
  showOutsideDays,
}: {
  months: number;
  mode: CalendarMode;
  selectedDates: Date[];
  showOutsideDays: boolean;
}) {
  const { locale } = useLocale();
  const className = createCellClassName(mode, selectedDates, locale);
  const single = React.useContext(CalendarStateContext);
  const range = React.useContext(RangeCalendarStateContext);
  const visibleStart = (single ?? range)?.visibleRange.start;

  // React Aria's own value stays empty in multiple mode, so its cells are told
  // here which days to announce as selected. The state is a new object on each
  // render, and a copy would lose the data React Aria keys on it.
  if (mode === "multiple" && single) {
    single.isSelected = (date) => {
      const day = toJsDate(date);
      return !!day && selectedDates.some((item) => isSameDay(item, day));
    };
  }

  return (
    <div className="flex flex-wrap gap-4">
      {Array.from({ length: months }).map((_, index) => (
        <CalendarGrid
          key={index}
          {...(index > 0 ? { offset: { months: index } } : {})}
          className="w-63 max-w-full grow table-fixed border-collapse"
        >
          <CalendarGridHeader>
            {(day) => (
              <CalendarHeaderCell className="h-9 text-center text-[0.8rem] font-normal text-muted-foreground">
                {day}
              </CalendarHeaderCell>
            )}
          </CalendarGridHeader>
          <CalendarGridBody>
            {(date) =>
              !showOutsideDays &&
              visibleStart &&
              !isSameMonth(date, visibleStart.add({ months: index })) ? (
                // An empty cell keeps the grid aligned without the day.
                <td className="h-9 p-0" />
              ) : (
                <CalendarCell date={date} className={className} />
              )
            }
          </CalendarGridBody>
        </CalendarGrid>
      ))}
    </div>
  );
}

export function Calendar(props: CalendarProps) {
  const {
    mode = "single",
    selected,
    onSelect,
    className,
    numberOfMonths = 1,
    defaultMonth,
    month,
    onMonthChange,
    showOutsideDays = true,
    disabled,
    initialFocus,
    errorMessage,
  } = props;
  // Passing `selected` at all makes the calendar controlled, so a parent
  // resetting it to undefined clears the selection instead of React Aria
  // silently switching to uncontrolled and keeping the old day.
  const isControlled = "selected" in props;
  const [internalMulti, setInternalMulti] = React.useState<Date[]>([]);

  const selectedDates = React.useMemo(() => {
    if (mode !== "multiple") return [] as Date[];
    if (Array.isArray(selected)) return selected;
    return isControlled ? [] : internalMulti;
  }, [internalMulti, isControlled, mode, selected]);

  const selectedDate =
    mode === "single" && selected instanceof Date ? selected : undefined;

  const selectedRange =
    mode === "range" &&
    selected &&
    !Array.isArray(selected) &&
    !(selected instanceof Date)
      ? (selected as DateRange)
      : undefined;

  const matchers = React.useMemo(() => normalizeMatchers(disabled), [disabled]);

  const minValue = React.useMemo(() => {
    const lower = matchers.find(
      (matcher) =>
        typeof matcher === "object" &&
        !Array.isArray(matcher) &&
        !(matcher instanceof Date) &&
        !!matcher.before,
    ) as { before?: Date } | undefined;
    return toDateValue(lower?.before);
  }, [matchers]);

  const maxValue = React.useMemo(() => {
    const upper = matchers.find(
      (matcher) =>
        typeof matcher === "object" &&
        !Array.isArray(matcher) &&
        !(matcher instanceof Date) &&
        !!matcher.after,
    ) as { after?: Date } | undefined;
    return toDateValue(upper?.after);
  }, [matchers]);

  const isDateUnavailable = React.useCallback(
    (dateValue: DateValue) => {
      const date = toJsDate(dateValue);
      if (!date) return false;
      return matchers.some((matcher) => isUnavailableByMatcher(date, matcher));
    },
    [matchers],
  );

  const defaultFocusedValue = defaultMonth
    ? toDateValue(defaultMonth)
    : undefined;

  const selectedDateValue = selectedDate
    ? toDateValue(selectedDate)
    : undefined;

  const rangeStart = selectedRange?.from
    ? toDateValue(selectedRange.from)
    : undefined;
  const rangeEnd = selectedRange?.to
    ? toDateValue(selectedRange.to)
    : undefined;
  const rangeValue =
    rangeStart && rangeEnd ? { start: rangeStart, end: rangeEnd } : undefined;

  const [focused, setFocused] = React.useState<DateValue | undefined>(() =>
    month
      ? undefined
      : (defaultFocusedValue ??
        selectedDateValue ??
        rangeValue?.start ??
        toDateValue(new Date())),
  );
  const focusedDate = toJsDate(focused);
  // `month` names only a month, so the day that has focus is kept here.
  const focusedValue =
    month && focused && focusedDate && isSameJsMonth(focusedDate, month)
      ? focused
      : toDateValue(month);

  const commonProps = {
    visibleDuration: { months: Math.max(1, numberOfMonths) },
    className: cn("w-fit max-w-full overflow-hidden p-3", className),
    ...(defaultFocusedValue ? { defaultFocusedValue } : {}),
    ...(focusedValue ? { focusedValue } : {}),
    ...(month || onMonthChange
      ? {
          onFocusChange: (next: DateValue) => {
            setFocused(next);
            const from = month ?? focusedDate;
            const to = toJsDate(next);
            if (to && !(from && isSameJsMonth(from, to))) {
              onMonthChange?.(new Date(to.getFullYear(), to.getMonth(), 1));
            }
          },
        }
      : {}),
    ...(minValue ? { minValue } : {}),
    ...(maxValue ? { maxValue } : {}),
    ...(matchers.length > 0 ? { isDateUnavailable } : {}),
    ...(initialFocus ? { autoFocus: true } : {}),
  };

  if (mode === "range") {
    return (
      <AriaRangeCalendar
        {...commonProps}
        {...(isControlled ? { value: rangeValue ?? null } : {})}
        onChange={(next) => {
          const from = toJsDate(next?.start);
          const to = toJsDate(next?.end);
          if (!from && !to) {
            onSelect?.(undefined);
            return;
          }

          onSelect?.({
            ...(from ? { from } : {}),
            ...(to ? { to } : {}),
          });
        }}
      >
        <CalendarHeader />
        <CalendarGridView
          months={numberOfMonths}
          mode={mode}
          selectedDates={[]}
          showOutsideDays={showOutsideDays}
        />
        {errorMessage ? (
          <Text slot="errorMessage" className="pt-2 text-sm text-destructive">
            {errorMessage}
          </Text>
        ) : null}
      </AriaRangeCalendar>
    );
  }

  return (
    <AriaCalendar
      {...commonProps}
      // In multiple mode React Aria's own value stays empty: it only reports
      // a change when its value changes, so re-clicking the last picked day
      // never reached onSelect and could not be removed.
      {...(mode === "multiple"
        ? { value: null }
        : isControlled
          ? { value: selectedDateValue ?? null }
          : {})}
      onChange={(next) => {
        const picked = toJsDate(next);
        if (!picked) {
          onSelect?.(undefined);
          return;
        }

        if (mode === "multiple") {
          const exists = selectedDates.some((d) => isSameDay(d, picked));
          const nextValues = exists
            ? selectedDates.filter((d) => !isSameDay(d, picked))
            : [...selectedDates, picked];
          setInternalMulti(nextValues);
          onSelect?.(nextValues);
          return;
        }

        onSelect?.(picked);
      }}
    >
      <CalendarHeader />
      <CalendarGridView
        months={numberOfMonths}
        mode={mode}
        selectedDates={selectedDates}
        showOutsideDays={showOutsideDays}
      />
      {errorMessage ? (
        <Text slot="errorMessage" className="pt-2 text-sm text-destructive">
          {errorMessage}
        </Text>
      ) : null}
    </AriaCalendar>
  );
}
