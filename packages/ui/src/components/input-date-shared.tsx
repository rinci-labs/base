"use client";

import { cn } from "@rinci/utils";
import * as React from "react";
import { MOTION_INTERACTIVE } from "./_motion.js";
import type { FieldSize } from "./_styles.js";

export type SegKey = "month" | "day" | "year";
export type Segments = Record<SegKey, string>;

const SEG_LIMITS: Record<SegKey, { min: number; max: number; len: number }> = {
  month: { min: 1, max: 12, len: 2 },
  day: { min: 1, max: 31, len: 2 },
  year: { min: 1900, max: 2100, len: 4 },
};

const SEG_PLACEHOLDER: Segments = {
  month: "MM",
  day: "DD",
  year: "YYYY",
};

const SEG_WIDTH: Record<FieldSize, Record<SegKey, string>> = {
  sm: { month: "w-6", day: "w-6", year: "w-11" },
  default: { month: "w-8", day: "w-8", year: "w-[3.2rem]" },
  lg: { month: "w-10", day: "w-10", year: "w-16" },
};

/** Supported tokens: MM, DD, YYYY. Separator = first non-token char. */
export function parseFormat(fmt: string): { order: SegKey[]; sep: string } {
  const sep = fmt.replace(/MM|DD|YYYY/g, "")[0] ?? "/";
  const order: SegKey[] = fmt
    .split(sep)
    .map((p) => (p === "MM" ? "month" : p === "DD" ? "day" : "year"));
  return { order, sep };
}

export function dateToSegments(date: Date): Segments {
  return {
    month: String(date.getMonth() + 1).padStart(2, "0"),
    day: String(date.getDate()).padStart(2, "0"),
    year: String(date.getFullYear()),
  };
}

/** Parses a segment record into a valid Date, or undefined if incomplete/invalid. */
export function segmentsToDate(seg: Segments): Date | undefined {
  const m = parseInt(seg.month, 10);
  const d = parseInt(seg.day, 10);
  const y = parseInt(seg.year, 10);
  // Require full-length segments: a half-typed month ("1" en route to "12")
  // would otherwise emit a date that echoes back before the next keystroke.
  if (
    m &&
    d &&
    y &&
    seg.month.length === SEG_LIMITS.month.len &&
    seg.day.length === SEG_LIMITS.day.len &&
    seg.year.length === SEG_LIMITS.year.len
  ) {
    const date = new Date(y, m - 1, d);
    if (!Number.isNaN(date.getTime()) && date.getMonth() === m - 1) {
      return date;
    }
  }
  return undefined;
}

function segmentInputClassName(key: SegKey, active: boolean, size: FieldSize) {
  return cn(
    "bg-transparent text-center outline-none tabular-nums caret-transparent select-none",
    // .select() on focus still paints the native selection, which can't be
    // eased; hide it so only the active-segment fade shows.
    "selection:bg-transparent",
    "rounded",
    MOTION_INTERACTIVE,
    "placeholder:text-muted-foreground/50",
    SEG_WIDTH[size][key],
    active && "bg-primary/10 text-primary",
  );
}

/** ArrowUp/ArrowDown clamp+pad step. */
export function stepSegmentValue(
  seg: Segments,
  key: SegKey,
  direction: 1 | -1,
): Segments {
  const { min, max, len } = SEG_LIMITS[key];
  const cur = parseInt(seg[key], 10) || min;
  const next = String(Math.min(Math.max(cur + direction, min), max)).padStart(
    len,
    "0",
  );
  return { ...seg, [key]: next };
}

/**
 * Digit-entry parse+clamp; reports whether focus should advance.
 *
 * On a full segment, `insertedData` (InputEvent.data) is used instead of
 * `raw`: after `.select()` on focus, browsers leave the caret inconsistently,
 * so `raw` can reconstruct the old value and the keystroke is lost.
 */
export function applySegmentDigits(
  seg: Segments,
  key: SegKey,
  raw: string,
  insertedData?: string | null,
): { seg: Segments; advance: boolean } {
  const { min, max, len } = SEG_LIMITS[key];
  const wasFull = seg[key].length === len;
  const insertedDigits = insertedData ? insertedData.replace(/\D/g, "") : "";
  const digits =
    wasFull && insertedDigits
      ? insertedDigits.slice(-len)
      : raw.replace(/\D/g, "").slice(-len);
  let val = digits;
  if (digits.length === len) {
    const n = parseInt(digits, 10);
    if (n > max) val = String(max).padStart(len, "0");
    else if (n < min) val = String(min).padStart(len, "0");
  }
  // Advance only at full length, so an ambiguous digit like month "2" stays editable.
  return { seg: { ...seg, [key]: val }, advance: val.length === len };
}

export function makeFlatId(prefix: string, key: SegKey): string {
  return prefix ? `${prefix}:${key}` : key;
}

/**
 * Group click handler: a click on separators, padding or the gap between range
 * groups focuses the nearest segment (groups may wrap onto two rows). Clicks on
 * inputs are skipped because `active` is still stale within that event.
 */
export function createGroupClickFocusNearest(
  active: string | null,
  flatIds: string[],
  refs: Record<string, React.RefObject<HTMLInputElement | null>>,
  focus: (id: string | undefined) => void,
) {
  return (e: React.MouseEvent<HTMLElement>) => {
    const target = e.target as Element;
    // React also bubbles clicks here from the portalled calendar popover.
    if (!e.currentTarget.contains(target)) return;
    if (target.closest("input, button")) return;
    if (active) return;
    let closestId: string | undefined;
    let closestDist = Number.POSITIVE_INFINITY;
    for (const id of flatIds) {
      const rect = refs[id]?.current?.getBoundingClientRect();
      if (!rect) continue;
      const dist = Math.hypot(
        e.clientX - (rect.left + rect.width / 2),
        e.clientY - (rect.top + rect.height / 2),
      );
      if (dist < closestDist) {
        closestDist = dist;
        closestId = id;
      }
    }
    focus(closestId ?? flatIds[0]);
  };
}

/** Focus controller over the flat segment id list, so moving across groups is index ± 1. */
export function createFocusController(
  ids: string[],
  refs: Record<string, React.RefObject<HTMLInputElement | null>>,
) {
  const focus = (id: string | undefined) => {
    if (!id) return;
    refs[id]?.current?.focus();
  };
  const focusNext = (id: string) => focus(ids[ids.indexOf(id) + 1]);
  const focusPrev = (id: string) => focus(ids[ids.indexOf(id) - 1]);
  return { focus, focusNext, focusPrev };
}

export interface SegmentGroupProps {
  /** "" for a single date, "from"/"to" for the groups of a range. */
  idPrefix?: string;
  order: SegKey[];
  sep: string;
  seg: Segments;
  /** Currently focused flat id (as produced by makeFlatId), or null. */
  active: string | null;
  disabled?: boolean | undefined;
  size: FieldSize;
  getRef: (flatId: string) => React.RefObject<HTMLInputElement | null>;
  onChangeSeg: (
    flatId: string,
    key: SegKey,
    raw: string,
    insertedData?: string | null,
  ) => void;
  onKeyDownSeg: (
    flatId: string,
    key: SegKey,
    e: React.KeyboardEvent<HTMLInputElement>,
  ) => void;
  onFocusSeg: (flatId: string) => void;
  onBlurSeg: () => void;
  /** Browser attributes forwarded onto each segment input. */
  inputProps?: Record<string, unknown> | undefined;
}

export function SegmentGroup({
  idPrefix = "",
  order,
  sep,
  seg,
  active,
  disabled,
  size,
  getRef,
  onChangeSeg,
  onKeyDownSeg,
  onFocusSeg,
  onBlurSeg,
  inputProps,
}: SegmentGroupProps) {
  const { autoFocus, ...segmentProps } = inputProps ?? {};

  return (
    <>
      {order.map((key, i) => {
        const flatId = makeFlatId(idPrefix, key);
        return (
          <React.Fragment key={flatId}>
            {i > 0 && (
              <span
                className="mx-0.5 select-none text-muted-foreground/40"
                aria-hidden="true"
              >
                {sep}
              </span>
            )}
            <input
              {...segmentProps}
              autoFocus={i === 0 && autoFocus === true}
              ref={getRef(flatId)}
              type="text"
              value={seg[key]}
              placeholder={SEG_PLACEHOLDER[key]}
              maxLength={SEG_LIMITS[key].len}
              disabled={disabled}
              inputMode="numeric"
              aria-label={idPrefix ? `${idPrefix} ${key}` : key}
              className={segmentInputClassName(key, active === flatId, size)}
              onChange={(e) =>
                onChangeSeg(
                  flatId,
                  key,
                  e.target.value,
                  (e.nativeEvent as InputEvent).data,
                )
              }
              onKeyDown={(e) => onKeyDownSeg(flatId, key, e)}
              onFocus={(e) => {
                onFocusSeg(flatId);
                // A full segment would block typing at maxLength; selecting
                // lets the next keystroke replace it (the caret is hidden).
                e.target.select();
              }}
              onBlur={onBlurSeg}
            />
          </React.Fragment>
        );
      })}
    </>
  );
}

export interface GroupLabelProps {
  "aria-label"?: string;
  "aria-labelledby"?: string;
}

function escapeAttribute(value: string): string {
  return typeof CSS !== "undefined" && typeof CSS.escape === "function"
    ? CSS.escape(value)
    : value.replace(/["\\]/g, "\\$&");
}

/**
 * Names a segmented date group. `<label htmlFor>` cannot label a div, so a
 * label pointing at the group's id is linked with aria-labelledby instead, and
 * clicking it focuses the first segment, as it would for an input. An explicit
 * aria-label or aria-labelledby wins; `fallback` is used only with neither.
 */
export function useGroupLabel(
  id: string | undefined,
  explicitLabel: string | undefined,
  explicitLabelledBy: string | undefined,
  fallback: string,
): GroupLabelProps {
  const [labelId, setLabelId] = React.useState<string | undefined>();

  React.useEffect(() => {
    if (!id || explicitLabel || explicitLabelledBy) return;
    const label = document.querySelector<HTMLLabelElement>(
      `label[for="${escapeAttribute(id)}"]`,
    );
    if (!label) return;
    if (!label.id) label.id = `${id}-label`;
    setLabelId(label.id);

    const focusFirstSegment = () => {
      document
        .getElementById(id)
        ?.querySelector<HTMLElement>(
          'input:not([type="hidden"]):not([disabled]), [tabindex]:not([tabindex="-1"])',
        )
        ?.focus();
    };
    label.addEventListener("click", focusFirstSegment);
    return () => label.removeEventListener("click", focusFirstSegment);
  }, [id, explicitLabel, explicitLabelledBy]);

  if (explicitLabelledBy) return { "aria-labelledby": explicitLabelledBy };
  if (explicitLabel) return { "aria-label": explicitLabel };
  if (labelId) return { "aria-labelledby": labelId };
  return { "aria-label": fallback };
}
