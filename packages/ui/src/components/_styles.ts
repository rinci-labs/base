import { cn } from "@rinci/utils";
import { cva } from "class-variance-authority";
import { MOTION_INTERACTIVE, MOTION_OVERLAY } from "./_motion.js";

/** Shared focus ring, matches shadcn / Base UI conventions */
export const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background";

export const FOCUS_RING_INVALID =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-destructive focus-visible:ring-offset-2 ring-offset-background";

/** For the visible part of a control whose focus sits on a hidden input. */
export const FOCUS_RING_SHOWN =
  "outline-none ring-2 ring-ring ring-offset-2 ring-offset-background";

export const FOCUS_RING_SHOWN_INVALID =
  "outline-none ring-2 ring-destructive ring-offset-2 ring-offset-background";

/** For elements React Aria marks with `data-focus-visible`. */
export const FOCUS_RING_DATA =
  "outline-none ring-offset-background data-[focus-visible]:ring-2 data-[focus-visible]:ring-ring data-[focus-visible]:ring-offset-2";

export const FOCUS_RING_WITHIN =
  "focus-within:outline-none focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 ring-offset-background";

export const FOCUS_RING_WITHIN_INVALID =
  "focus-within:outline-none focus-within:ring-2 focus-within:ring-destructive focus-within:ring-offset-2 ring-offset-background";

/**
 * Focus for bordered fields: the border takes the ring colour (the solid,
 * 3:1 indicator) and a soft halo sits outside it. No offset gap, so a field
 * does not appear to jump when focused.
 */
export const FIELD_FOCUS =
  "focus-visible:outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/25";

export const FIELD_FOCUS_WITHIN =
  "focus-within:outline-none focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/25";

export const DISABLED =
  "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50";

export const DISABLED_DATA =
  "aria-disabled:pointer-events-none aria-disabled:cursor-not-allowed aria-disabled:opacity-50 data-[disabled=true]:pointer-events-none data-[disabled=true]:cursor-not-allowed data-[disabled=true]:opacity-50";

/**
 * `relative` keeps the visually hidden input inside the control. Without a
 * positioned ancestor it is placed against the page, escapes any scroll
 * container and can make the document taller than the viewport.
 */
export const CONTROL_ROOT =
  "group relative flex cursor-pointer select-none items-center gap-2";

export const CONTROL_ROOT_START =
  "group relative flex cursor-pointer select-none items-start gap-3";

export const CONTROL_LABEL = "text-sm font-medium leading-none text-foreground";

export const CONTROL_DESCRIPTION =
  "text-xs leading-relaxed text-muted-foreground";

export function fieldErrorClass(error?: boolean) {
  return error
    ? "border-destructive focus-visible:border-destructive focus-visible:ring-destructive/25 aria-invalid:border-destructive"
    : undefined;
}

/**
 * Keeps autofilled fields on-theme.
 *
 * Chrome paints `:-webkit-autofill` with its own background and text colour and
 * ignores `background-color`, so the fill is faked with a large inset shadow
 * and the text colour is forced. The long transition delay is the standard
 * trick that stops the browser repainting its colour afterwards.
 */
export const FIELD_AUTOFILL = /* @__PURE__ */ [
  "autofill:[-webkit-text-fill-color:hsl(var(--foreground))]",
  "autofill:[box-shadow:0_0_0_1000px_hsl(var(--background))_inset]",
  "autofill:[transition:background-color_0s_600000s]",
].join(" ");

/** iOS Safari zooms the page into any focused field set below 16px. */
export const FIELD_TEXT_IOS = "supports-[-webkit-touch-callout:none]:text-base";

/** Keeps fixed edges clear of the notch, Dynamic Island and home indicator. */
export const SAFE_AREA = {
  top: "pt-[env(safe-area-inset-top)]",
  bottom: "pb-[env(safe-area-inset-bottom)]",
  left: "pl-[env(safe-area-inset-left)]",
  right: "pr-[env(safe-area-inset-right)]",
} as const;

/**
 * Grows the tap area to Apple's 44pt minimum on touch screens without changing
 * the visual size. Place before positioning classes so `absolute` can win.
 */
export const TOUCH_TARGET =
  "relative after:absolute after:left-1/2 after:top-1/2 after:size-11 after:-translate-x-1/2 after:-translate-y-1/2 [@media(pointer:fine)]:after:hidden";

/** Stops the iOS long-press callout on surfaces that take drag gestures. */
export const NO_TOUCH_CALLOUT = "[-webkit-touch-callout:none]";

const fieldBase = [
  "flex w-full rounded-md border border-input bg-background text-foreground shadow-xs",
  FIELD_AUTOFILL,
  MOTION_INTERACTIVE,
  "placeholder:text-muted-foreground/80",
  "hover:border-foreground/25",
  FIELD_FOCUS,
  DISABLED,
] as const;

export const inputVariants = /* @__PURE__ */ cva(fieldBase, {
  variants: {
    size: {
      sm: /* @__PURE__ */ cn("h-8 text-xs file:text-xs", FIELD_TEXT_IOS),
      default: /* @__PURE__ */ cn("h-9 text-sm file:text-sm", FIELD_TEXT_IOS),
      lg: "h-11 text-base file:text-base",
    },
  },
  defaultVariants: { size: "default" },
});

export const textareaVariants = /* @__PURE__ */ cva(
  [fieldBase, "resize-y min-h-[80px] px-3 py-2"],
  {
    variants: {
      size: {
        sm: /* @__PURE__ */ cn(
          "min-h-[60px] px-2.5 py-1.5 text-xs",
          FIELD_TEXT_IOS,
        ),
        default: /* @__PURE__ */ cn(
          "min-h-[80px] px-3 py-2 text-sm",
          FIELD_TEXT_IOS,
        ),
        lg: "min-h-[100px] px-4 py-3 text-base",
      },
    },
    defaultVariants: { size: "default" },
  },
);

export const checkboxVariants = /* @__PURE__ */ cva(
  [
    "flex shrink-0 items-center justify-center rounded-[5px] border border-input bg-background shadow-xs",
    MOTION_INTERACTIVE,
  ],
  {
    variants: {
      size: {
        sm: "size-3.5 [&_svg]:size-2.5",
        default: "size-4 [&_svg]:size-3",
        lg: "size-5 rounded-sm [&_svg]:size-3.5",
      },
    },
    defaultVariants: { size: "default" },
  },
);

export const switchTrackVariants = /* @__PURE__ */ cva(
  [
    "relative inline-flex shrink-0 items-center rounded-full border border-transparent",
    MOTION_INTERACTIVE,
  ],
  {
    variants: {
      size: {
        sm: "h-[22px] w-[38px]",
        default: "h-[28px] w-[48px]",
        lg: "h-[34px] w-[60px]",
      },
    },
    defaultVariants: { size: "default" },
  },
);

export const switchThumbVariants = /* @__PURE__ */ cva(
  [
    "pointer-events-none block rounded-full bg-background shadow-sm ring-1 ring-black/5",
    MOTION_INTERACTIVE,
  ],
  {
    variants: {
      size: {
        sm: "h-[18px] w-[18px]",
        default: "h-[24px] w-[24px]",
        lg: "h-[30px] w-[30px]",
      },
      selected: {
        true: "",
        false: "translate-x-[2px]",
      },
    },
    compoundVariants: [
      { size: "sm", selected: true, className: "translate-x-[18px]" },
      { size: "default", selected: true, className: "translate-x-[22px]" },
      { size: "lg", selected: true, className: "translate-x-[28px]" },
    ],
    defaultVariants: { size: "default", selected: false },
  },
);

export const radioIndicatorVariants = /* @__PURE__ */ cva(
  [
    "mt-0.5 flex shrink-0 items-center justify-center rounded-full border border-input bg-background shadow-xs",
    MOTION_INTERACTIVE,
  ],
  {
    variants: {
      size: {
        sm: "size-3.5",
        default: "size-4",
        lg: "size-5",
      },
    },
    defaultVariants: { size: "default" },
  },
);

export const cardVariants = /* @__PURE__ */ cva(
  "rounded-xl text-card-foreground",
  {
    variants: {
      variant: {
        default: "border border-border bg-card shadow-xs",
        /** Borderless card lifted by its background and shadow alone. */
        flat: "bg-card shadow-sm",
        /** Borderless recessed surface for grouped or secondary content. */
        muted: "bg-muted",
        ghost: "bg-transparent",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

export const alertVariants = /* @__PURE__ */ cva(
  "relative flex w-full gap-3 rounded-xl border p-4 text-sm",
  {
    variants: {
      variant: {
        default: "bg-background text-foreground",
        destructive:
          "border-destructive/30 bg-destructive/5 text-destructive [&_svg]:text-destructive",
        success:
          "border-success/30 bg-success/5 text-success [&_svg]:text-success",
        warning:
          "border-warning/40 bg-warning/10 text-warning-foreground dark:text-warning [&_svg]:text-current",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

export const OVERLAY_SURFACE = /* @__PURE__ */ cn(
  "z-50 rounded-lg border border-border bg-popover text-popover-foreground shadow-lg outline-none",
);

/**
 * Scrolls overlay content that is taller than the space React Aria measured.
 * React Aria sets that space as an inline `max-height` on the popover, so this
 * goes on its direct child.
 */
export const OVERLAY_SCROLL =
  "themed-scroll max-h-[inherit] max-w-[calc(100vw-1.5rem)] overflow-y-auto overscroll-contain";

/** Popover and HoverCard content: the surface plus scrolling within React Aria's max-height. */
export const OVERLAY_PANEL = /* @__PURE__ */ cn(
  OVERLAY_SURFACE,
  OVERLAY_SCROLL,
);

/**
 * No blur on phones: redrawing a full-screen blur while a sheet slides drops
 * frames there. The tap highlight is off because the backdrop takes taps, and
 * the browser would flash the whole screen on every tap outside.
 */
export const OVERLAY_BACKDROP = /* @__PURE__ */ cn(
  "fixed inset-0 z-50 bg-black/45 md:backdrop-blur-[3px]",
  "[-webkit-tap-highlight-color:transparent]",
);

/**
 * No `hover:` highlight: React Aria and cmdk move focus or selection with the
 * pointer, and a hover style would leave a second item lit while the keyboard
 * moves on. Plain-button lists add `MENU_ITEM_HOVER`.
 */
export const MENU_ITEM = /* @__PURE__ */ cn(
  "relative flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none",
  MOTION_INTERACTIVE,
  "focus-visible:bg-accent focus-visible:text-accent-foreground",
  "data-[focused]:bg-accent data-[focused]:text-accent-foreground",
  DISABLED_DATA,
  "[&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0",
);

export const MENU_ITEM_HOVER = "hover:bg-accent hover:text-accent-foreground";

export const MENU_SEPARATOR = "my-1 h-px bg-border";

export const MENU_LABEL =
  "px-2 py-1.5 text-xs font-medium text-muted-foreground";

export const DIALOG_CHROME =
  "border border-border bg-background text-foreground shadow-xl outline-none";

export const DIALOG_SURFACE = /* @__PURE__ */ cn(DIALOG_CHROME, "rounded-2xl");

export const DIALOG_CONTENT = /* @__PURE__ */ cn(
  "fixed left-1/2 top-1/2 z-50 grid w-full max-w-lg -translate-x-1/2 -translate-y-1/2 gap-4 p-6",
  DIALOG_SURFACE,
  MOTION_OVERLAY,
);

export const TOOLTIP_SURFACE = /* @__PURE__ */ cn(
  "z-50 max-w-xs overflow-hidden rounded-md bg-foreground px-2.5 py-1 text-xs font-medium leading-snug text-background shadow-md select-none",
  MOTION_OVERLAY,
);

export const ICON_BUTTON = /* @__PURE__ */ cn(
  TOUCH_TARGET,
  "inline-flex h-7 w-7 items-center justify-center rounded-md border border-border bg-background text-foreground shadow-xs",
  MOTION_INTERACTIVE,
  FOCUS_RING,
  DISABLED_DATA,
  "data-[hovered]:bg-accent data-[hovered]:text-accent-foreground",
  "data-[pressed]:scale-[0.97]",
);

export const FIELD_GROUP = /* @__PURE__ */ cn(
  "flex w-full min-w-0 items-center overflow-hidden rounded-md border border-input bg-background text-sm text-foreground shadow-xs",
  // Composite fields hold their own inner inputs, so the autofill override has
  // to reach them from the group.
  "[&_input]:autofill:[-webkit-text-fill-color:hsl(var(--foreground))]",
  "[&_input]:autofill:[box-shadow:0_0_0_1000px_hsl(var(--background))_inset]",
  "[&_input]:autofill:[transition:background-color_0s_600000s]",
  FIELD_TEXT_IOS,
  MOTION_INTERACTIVE,
  "hover:border-foreground/25",
  FIELD_FOCUS_WITHIN,
  DISABLED,
);

/** Shared height/padding/text scale for FIELD_GROUP-based composite controls (Input.Date, Input.DateRange, Input.Currency). */
export const FIELD_SIZE = {
  sm: { height: "h-8", padding: "px-2.5", text: "text-xs" },
  default: { height: "h-9", padding: "px-3", text: "text-sm" },
  lg: { height: "h-11", padding: "px-4", text: "text-base" },
} as const;

export type FieldSize = keyof typeof FIELD_SIZE;

export const FIELD_ERROR_TEXT = "text-xs leading-relaxed text-destructive";

export const swipeTrackVariants = /* @__PURE__ */ cva(
  "relative isolate flex h-[52px] w-full min-w-[12rem] items-center overflow-hidden rounded-full border border-border bg-muted/35 text-[13px] text-muted-foreground select-none touch-none [-webkit-touch-callout:none]",
);

/** Lives here so class-only consumers do not pull in the React Aria button. */
export const buttonVariants = /* @__PURE__ */ cva(
  [
    "inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium",
    "cursor-pointer select-none rounded-md text-sm shadow-xs",
    // A hairline top highlight gives solid fills a little depth.
    "[--btn-highlight:inset_0_1px_0_rgb(255_255_255/0.14)]",
    MOTION_INTERACTIVE,
    FOCUS_RING,
    DISABLED_DATA,
    "data-[pressed]:scale-[0.97]",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-[var(--btn-highlight),var(--shadow-xs)] data-[hovered]:bg-primary/88",
        destructive:
          "bg-destructive text-destructive-foreground shadow-[var(--btn-highlight),var(--shadow-xs)] data-[hovered]:bg-destructive/90",
        outline:
          "border border-input bg-background data-[hovered]:border-foreground/20 data-[hovered]:bg-accent data-[hovered]:text-accent-foreground",
        secondary:
          "bg-secondary text-secondary-foreground shadow-none data-[hovered]:bg-accent",
        ghost:
          "shadow-none data-[hovered]:bg-accent data-[hovered]:text-accent-foreground",
        link: "text-primary underline-offset-4 data-[hovered]:underline shadow-none",
        success:
          "bg-success text-success-foreground data-[hovered]:bg-success/90",
        warning:
          "bg-warning text-warning-foreground data-[hovered]:bg-warning/90",
      },
      size: {
        sm: "h-8 px-3 text-xs [&_svg]:size-3.5",
        default: "h-9 px-4 [&_svg]:size-4",
        lg: "h-11 px-6 text-base [&_svg]:size-4",
        icon: "h-9 w-9 [&_svg]:size-4",
        "icon-sm": "h-8 w-8 [&_svg]:size-3.5",
        "icon-lg": "h-11 w-11 [&_svg]:size-5",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);
