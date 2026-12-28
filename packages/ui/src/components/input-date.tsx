"use client";

import { cn } from "@rinci/utils";
import { CalendarIcon } from "lucide-react";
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
import { Calendar } from "./calendar.js";
import {
  applySegmentDigits,
  createFocusController,
  createGroupClickFocusNearest,
  dateToSegments,
  type GroupLabelProps,
  makeFlatId,
  parseFormat,
  SegmentGroup,
  segmentsToDate,
  stepSegmentValue,
  useGroupLabel,
} from "./input-date-shared.js";
import { Popover } from "./popover.js";

export interface InputDateProps extends FieldBrowserProps, GroupLabelProps {
  /** Also links a `<label htmlFor>` with this id to the field. */
  id?: string;
  value?: Date | undefined;
  onChange?: (date: Date | undefined) => void;
  disabled?: boolean;
  error?: boolean;
  /** Show calendar picker button inside the input */
  withCalendar?: boolean;
  size?: FieldSize;
  /**
   * Date format controlling segment order and separator.
   * Tokens: MM (month), DD (day), YYYY (year).
   * @example "MM/DD/YYYY" | "DD/MM/YYYY" | "YYYY-MM-DD" | "DD-MM-YYYY"
   * @default "MM/DD/YYYY"
   */
  format?: string;
  className?: string;
}

const InputDate = React.forwardRef<HTMLDivElement, InputDateProps>(
  function InputDate(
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
      "Date input",
    );
    const { order, sep } = React.useMemo(() => parseFormat(format), [format]);
    const flatIds = React.useMemo(
      () => order.map((key) => makeFlatId("", key)),
      [order],
    );

    const [seg, setSeg] = React.useState(() =>
      value && !Number.isNaN(value.getTime())
        ? dateToSegments(value)
        : { month: "", day: "", year: "" },
    );
    const [active, setActive] = React.useState<string | null>(null);
    const [calOpen, setCalOpen] = React.useState(false);
    const prevFormatRef = React.useRef(format);
    // The date last sent through onChange. It comes back as `value`, and
    // syncing from it would wipe segments that are still being typed.
    const emittedRef = React.useRef<{ time: number | undefined } | null>(null);

    const refs = {
      month: React.useRef<HTMLInputElement>(null),
      day: React.useRef<HTMLInputElement>(null),
      year: React.useRef<HTMLInputElement>(null),
    };
    const { focus, focusNext, focusPrev } = createFocusController(
      flatIds,
      refs,
    );

    React.useEffect(() => {
      if (emittedRef.current && emittedRef.current.time === value?.getTime()) {
        return;
      }
      emittedRef.current = null;
      if (!value) {
        setSeg({ month: "", day: "", year: "" });
        return;
      }
      if (Number.isNaN(value.getTime())) return;
      const next = dateToSegments(value);
      setSeg((prev) =>
        prev.month === next.month &&
        prev.day === next.day &&
        prev.year === next.year
          ? prev
          : next,
      );
    }, [value]);

    const emit = (next: Record<"month" | "day" | "year", string>) => {
      const date = segmentsToDate(next);
      emittedRef.current = { time: date?.getTime() };
      onChange?.(date);
    };

    // Only move focus on an actual format change while this field is active.
    // This avoids offscreen docs thumbnails stealing focus and causing scroll jumps.
    React.useEffect(() => {
      if (prevFormatRef.current === format) return;
      prevFormatRef.current = format;
      if (!active || disabled) return;
      const target = flatIds.includes(active) ? active : flatIds[0];
      if (target) focus(target);
    }, [active, disabled, format, flatIds, focus]);

    const handleKeyDown = (
      flatId: string,
      key: "month" | "day" | "year",
      e: React.KeyboardEvent<HTMLInputElement>,
    ) => {
      if (e.key === "ArrowUp" || e.key === "ArrowDown") {
        e.preventDefault();
        if (browserProps.readOnly) return;
        const nextSeg = stepSegmentValue(
          seg,
          key,
          e.key === "ArrowUp" ? 1 : -1,
        );
        setSeg(nextSeg);
        emit(nextSeg);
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
      key: "month" | "day" | "year",
      raw: string,
      insertedData?: string | null,
    ) => {
      if (browserProps.readOnly) return;
      const { seg: nextSeg, advance } = applySegmentDigits(
        seg,
        key,
        raw,
        insertedData,
      );
      setSeg(nextSeg);
      emit(nextSeg);
      if (advance) focusNext(flatId);
    };

    const handleCalendarSelect = (date: Date | undefined) => {
      if (date) {
        setSeg(dateToSegments(date));
        onChange?.(date);
      }
      setCalOpen(false);
    };

    const calValue = segmentsToDate(seg);

    return (
      <div
        ref={ref}
        id={id}
        role="group"
        {...groupLabel}
        aria-invalid={error || undefined}
        className={cn(
          FIELD_GROUP,
          FIELD_SIZE[size].height,
          FIELD_SIZE[size].padding,
          FIELD_SIZE[size].text,
          fieldErrorClass(error),
          error && FOCUS_RING_WITHIN_INVALID,
          disabled && "cursor-not-allowed opacity-50",
          className,
        )}
        onClick={createGroupClickFocusNearest(active, flatIds, refs, focus)}
      >
        <SegmentGroup
          order={order}
          sep={sep}
          seg={seg}
          active={active}
          disabled={disabled}
          size={size}
          getRef={(flatId) => refs[flatId as "month" | "day" | "year"]}
          onChangeSeg={handleChange}
          onKeyDownSeg={handleKeyDown}
          onFocusSeg={(flatId) => setActive(flatId)}
          onBlurSeg={() => setActive(null)}
          inputProps={browserFieldProps(browserProps, {
            autoComplete: "off",
            spellCheck: false,
          })}
        />

        {name && (
          <input
            type="hidden"
            name={name}
            form={browserProps.form}
            disabled={disabled}
            value={calValue?.toISOString() ?? ""}
          />
        )}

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
                mode="single"
                {...(calValue ? { selected: calValue } : {})}
                onSelect={(value) => {
                  handleCalendarSelect(
                    value instanceof Date ? value : undefined,
                  );
                }}
                defaultMonth={calValue ?? new Date()}
                initialFocus
              />
            </Popover.Content>
          </Popover>
        )}
      </div>
    );
  },
);
InputDate.displayName = "Input.Date";

export { InputDate };
