import * as React from "react";

export const MOTION_EASE_STANDARD = "cubic-bezier(0.22,1,0.36,1)";

export const MOTION_DURATION_FAST = 120;
export const MOTION_DURATION_BASE = 160;
export const MOTION_DURATION_SLOW = 220;

export const MOTION_VAR_OVERLAY_DURATION = "--theme-motion-overlay-duration";
export const MOTION_VAR_INTERACTIVE_DURATION =
  "--theme-motion-interactive-duration";
export const MOTION_VAR_EASE = "--theme-motion-ease-standard";

function parseDurationToMs(raw: string): number | null {
  const value = raw.trim().toLowerCase();
  if (!value) return null;

  if (value.endsWith("ms")) {
    const ms = Number(value.slice(0, -2).trim());
    return Number.isFinite(ms) && ms >= 0 ? ms : null;
  }

  if (value.endsWith("s")) {
    const seconds = Number(value.slice(0, -1).trim());
    return Number.isFinite(seconds) && seconds >= 0 ? seconds * 1000 : null;
  }

  const numeric = Number(value);
  return Number.isFinite(numeric) && numeric >= 0 ? numeric : null;
}

export function resolveMotionDurationMs(
  variableName: string,
  fallbackMs: number,
): number {
  if (typeof window === "undefined") return fallbackMs;
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue(variableName)
    .trim();
  const parsed = parseDurationToMs(raw);
  return parsed ?? fallbackMs;
}

/** Tailwind v4 `scale-*`, `rotate-*` and `translate-*` set their own CSS properties, not `transform`. */
export const MOTION_INTERACTIVE =
  "transition-[background-color,color,border-color,box-shadow,transform,translate,scale,rotate,opacity] [--tw-duration:var(--theme-motion-interactive-duration,0.15s)] [--tw-ease:var(--theme-motion-ease-standard,cubic-bezier(0.22,1,0.36,1))] motion-reduce:transition-none";

export const MOTION_OVERLAY =
  "transition-[opacity,transform,translate,scale] [--tw-duration:var(--theme-motion-overlay-duration,0.2s)] [--tw-ease:var(--theme-motion-ease-standard,cubic-bezier(0.22,1,0.36,1))] motion-reduce:transition-none";

/** Fallback used when the overlay duration variable is unset. Matches the theme default. */
export const MOTION_OVERLAY_DURATION_MS = 200;

/** Builds a `var()` reference for inline styles, so no literal is duplicated. */
export function motionVar(name: string, fallback: string): string {
  return `var(${name}, ${fallback})`;
}

/** SSR-safe reduced-motion flag. Inline transitions beat the utility class. */
export function usePrefersReducedMotion(): boolean {
  return React.useSyncExternalStore(
    (onChange) => {
      const query = window.matchMedia("(prefers-reduced-motion: reduce)");
      query.addEventListener("change", onChange);
      return () => query.removeEventListener("change", onChange);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

/** Duration and easing live inline so the panel animates without a scanned class. */
export function overlayTransitionStyle(
  property: string,
  reducedMotion = false,
): React.CSSProperties {
  return {
    transitionProperty: reducedMotion ? "none" : property,
    transitionDuration: motionVar(
      MOTION_VAR_OVERLAY_DURATION,
      `${MOTION_OVERLAY_DURATION_MS}ms`,
    ),
    transitionTimingFunction: motionVar(MOTION_VAR_EASE, MOTION_EASE_STANDARD),
  };
}

/* ── Hand-rolled overlays (dialog, drawer, select) ───────────────────────── */
/* These drive visibility from a `data-state` attribute we set ourselves.
   Tailwind v4 `scale` / `translate` are separate CSS properties, so a
   `transform` transition does not interpolate them and the panel pops. */

export const MOTION_OVERLAY_ENTER =
  "data-[state=open]:opacity-100 data-[state=open]:scale-100";

export const MOTION_OVERLAY_EXIT =
  "data-[state=closed]:opacity-0 data-[state=closed]:scale-95";

/** Fade + zoom for a centered dialog. Translate stays put so the panel does not shift. */
export const MOTION_DIALOG_PANEL = /* @__PURE__ */ [
  "origin-center",
  "transition-[opacity,scale]",
  "[--tw-duration:var(--theme-motion-overlay-duration,0.2s)]",
  "[--tw-ease:var(--theme-motion-ease-standard,cubic-bezier(0.22,1,0.36,1))]",
  "motion-reduce:transition-none",
  MOTION_OVERLAY_ENTER,
  MOTION_OVERLAY_EXIT,
].join(" ");

/* ── React Aria overlays (popover, tooltip, menu, hover card) ────────────── */
/* React Aria exposes `data-entering` / `data-exiting` instead, and animates
   with keyframes rather than transitions. Timing still comes from the same
   theme variables, so the customizer affects every overlay alike.

   Closing keyframes need `fill-mode-forwards`: a phone can paint a frame
   between the end of the animation and the unmount, and the overlay would
   show whole again in it. `animate-none` repeats the state variant because
   `data-[entering]:animate-in` outranks a bare `motion-reduce:`.

   Exits run at three quarters of the entry, and the panel scales out of the
   point React Aria anchored it to rather than its own centre. */

const OVERLAY_KEYFRAME_TIMING = [
  "origin-[var(--trigger-anchor-point)]",
  "data-[entering]:[animation-duration:var(--theme-motion-overlay-duration,0.2s)]",
  "data-[entering]:[animation-timing-function:var(--theme-motion-ease-standard,cubic-bezier(0.22,1,0.36,1))]",
  "data-[exiting]:[animation-duration:calc(var(--theme-motion-overlay-duration,0.2s)*0.75)]",
  "data-[exiting]:[animation-timing-function:var(--theme-motion-ease-standard,cubic-bezier(0.22,1,0.36,1))]",
];

const OVERLAY_KEYFRAME_REDUCED =
  "motion-reduce:data-[entering]:animate-none motion-reduce:data-[exiting]:animate-none";

export const MOTION_OVERLAY_RAC = /* @__PURE__ */ [
  ...OVERLAY_KEYFRAME_TIMING,
  "data-[entering]:animate-in data-[entering]:fade-in-0 data-[entering]:zoom-in-95",
  "data-[exiting]:animate-out data-[exiting]:fade-out-0 data-[exiting]:zoom-out-95 data-[exiting]:fill-mode-forwards",
  OVERLAY_KEYFRAME_REDUCED,
].join(" ");

/** The React Aria popover wrapping a Popover or HoverCard panel. */
export const MOTION_OVERLAY_POSITIONER = /* @__PURE__ */ [
  "outline-none",
  MOTION_OVERLAY_RAC,
].join(" ");

/** Tooltips are glanced at, not read: shorter and with less travel than a popover. */
export const MOTION_TOOLTIP_RAC = /* @__PURE__ */ [
  "origin-[var(--trigger-anchor-point)]",
  "data-[entering]:[animation-duration:calc(var(--theme-motion-overlay-duration,0.2s)*0.65)]",
  "data-[entering]:[animation-timing-function:var(--theme-motion-ease-standard,cubic-bezier(0.22,1,0.36,1))]",
  "data-[exiting]:[animation-duration:calc(var(--theme-motion-overlay-duration,0.2s)*0.5)]",
  "data-[exiting]:[animation-timing-function:var(--theme-motion-ease-standard,cubic-bezier(0.22,1,0.36,1))]",
  "data-[entering]:animate-in data-[entering]:fade-in-0 data-[entering]:zoom-in-[0.97]",
  "data-[exiting]:animate-out data-[exiting]:fade-out-0 data-[exiting]:fill-mode-forwards",
  OVERLAY_KEYFRAME_REDUCED,
].join(" ");

/** The same motion for popups that set `data-state` themselves (select). */
export const MOTION_OVERLAY_STATE = /* @__PURE__ */ [
  "data-[state=open]:[animation-duration:var(--theme-motion-overlay-duration,0.2s)]",
  "data-[state=open]:[animation-timing-function:var(--theme-motion-ease-standard,cubic-bezier(0.22,1,0.36,1))]",
  "data-[state=closed]:[animation-duration:calc(var(--theme-motion-overlay-duration,0.2s)*0.75)]",
  "data-[state=closed]:[animation-timing-function:var(--theme-motion-ease-standard,cubic-bezier(0.22,1,0.36,1))]",
  "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
  "data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=closed]:fill-mode-forwards",
  "motion-reduce:data-[state=open]:animate-none motion-reduce:data-[state=closed]:animate-none",
].join(" ");

/* ── React Aria sheet (mobile sidebar) ───────────────────────────────────── */
/* Transitions, not keyframes: closing a sheet that is still opening continues
   from where it is instead of jumping to fully open first. Backdrop and panel
   share the drawer's clock so they finish together. */

const SHEET_TIMING =
  "[--tw-duration:var(--theme-motion-drawer-duration,0.32s)] [--tw-ease:var(--theme-motion-drawer-ease,cubic-bezier(0.32,0.72,0,1))] motion-reduce:transition-none";

export const MOTION_SHEET_BACKDROP_RAC = /* @__PURE__ */ [
  "transition-opacity data-[entering]:opacity-0 data-[exiting]:opacity-0",
  SHEET_TIMING,
].join(" ");

export const MOTION_SHEET_LEFT_RAC = /* @__PURE__ */ [
  "transition-[translate] data-[entering]:-translate-x-full data-[exiting]:-translate-x-full",
  SHEET_TIMING,
].join(" ");

/** Directional slide matched to the placement React Aria resolved. */
export const MOTION_OVERLAY_RAC_SLIDE = /* @__PURE__ */ [
  "data-[entering]:placement-bottom:slide-in-from-top-1",
  "data-[entering]:placement-top:slide-in-from-bottom-1",
  "data-[entering]:placement-left:slide-in-from-right-1",
  "data-[entering]:placement-right:slide-in-from-left-1",
  "data-[exiting]:placement-bottom:slide-out-to-top-1",
  "data-[exiting]:placement-top:slide-out-to-bottom-1",
  "data-[exiting]:placement-left:slide-out-to-right-1",
  "data-[exiting]:placement-right:slide-out-to-left-1",
].join(" ");

/* ── Expand / collapse and layout ────────────────────────────────────────── */

/** Grid-rows expand used by Accordion and Collapsible. */
export const MOTION_COLLAPSE = /* @__PURE__ */ [
  "transition-[grid-template-rows,opacity]",
  "[--tw-duration:var(--theme-motion-overlay-duration,0.2s)]",
  "[--tw-ease:var(--theme-motion-ease-standard,cubic-bezier(0.22,1,0.36,1))]",
  "motion-reduce:transition-none",
].join(" ");

/** Width/height changes, such as the sidebar collapsing. */
export const MOTION_LAYOUT = /* @__PURE__ */ [
  "[--tw-duration:var(--theme-motion-overlay-duration,0.2s)]",
  "[--tw-ease:var(--theme-motion-ease-standard,cubic-bezier(0.22,1,0.36,1))]",
  "motion-reduce:transition-none",
].join(" ");

/** Row states for a `grid` + `MOTION_COLLAPSE` expand/collapse panel. */
export const COLLAPSE_OPEN = "grid-rows-[1fr] opacity-100";
export const COLLAPSE_CLOSED = "grid-rows-[0fr] opacity-0";

/** Non-reactive reduced-motion check, for code that reads it once inside an effect. */
export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}
