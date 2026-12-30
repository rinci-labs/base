/**
 * Class recipes shared by every Rinci UI adapter (Solid, Vue, Svelte).
 *
 * They only use native pseudo-classes and the `data-*` attributes Ark UI sets
 * on its parts (`data-state`, `data-disabled`, `data-focus-visible`, ...), so
 * the same string styles a component in any framework.
 */
import { cva } from "class-variance-authority";

const MOTION =
  "transition-[background-color,color,border-color,box-shadow,transform,translate,scale,rotate,opacity] [--tw-duration:var(--theme-motion-interactive-duration,0.15s)] [--tw-ease:var(--theme-motion-ease-standard,cubic-bezier(0.22,1,0.36,1))] motion-reduce:transition-none";

const FOCUS_RING =
  "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background data-[focus-visible]:ring-2 data-[focus-visible]:ring-ring data-[focus-visible]:ring-offset-2";

/** Ring drawn on a visual control whose real input is a hidden sibling. */
const FOCUS_RING_PEER =
  "data-[focus-visible]:ring-2 data-[focus-visible]:ring-ring data-[focus-visible]:ring-offset-2 ring-offset-background";

const FIELD_FOCUS =
  "outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/25";

const DISABLED =
  "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 data-[disabled]:pointer-events-none data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50";

const OVERLAY_MOTION =
  "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=closed]:fill-mode-forwards data-[state=open]:[animation-duration:var(--theme-motion-overlay-duration,0.2s)] data-[state=closed]:[animation-duration:var(--theme-motion-overlay-duration,0.2s)] motion-reduce:data-[state=open]:animate-none motion-reduce:data-[state=closed]:animate-none";

const OVERLAY_SURFACE =
  "z-50 rounded-lg border border-border bg-popover text-popover-foreground shadow-lg outline-none";

/* ── Button ──────────────────────────────────────────────────────────────── */

export const button = cva(
  [
    "inline-flex cursor-pointer select-none items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium shadow-xs",
    "[--btn-highlight:inset_0_1px_0_rgb(255_255_255/0.14)]",
    "active:scale-[0.97] [&_svg]:pointer-events-none [&_svg]:shrink-0",
    MOTION,
    FOCUS_RING,
    DISABLED,
  ],
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-[var(--btn-highlight),var(--shadow-xs)] hover:bg-primary/88",
        destructive:
          "bg-destructive text-destructive-foreground shadow-[var(--btn-highlight),var(--shadow-xs)] hover:bg-destructive/90",
        outline:
          "border border-input bg-background hover:border-foreground/20 hover:bg-accent hover:text-accent-foreground",
        secondary:
          "bg-secondary text-secondary-foreground shadow-none hover:bg-accent",
        ghost: "shadow-none hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 shadow-none hover:underline",
        success: "bg-success text-success-foreground hover:bg-success/90",
        warning: "bg-warning text-warning-foreground hover:bg-warning/90",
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
    defaultVariants: { variant: "default", size: "default" },
  },
);

/* ── Badge ───────────────────────────────────────────────────────────────── */

export const badge = cva(
  "inline-flex items-center rounded-md border border-transparent font-medium tracking-tight",
  {
    variants: {
      size: {
        sm: "px-2 py-0.5 text-[10px]",
        default: "px-2.5 py-0.5 text-xs",
        lg: "px-3 py-1 text-sm",
      },
      variant: {
        default: "bg-primary text-primary-foreground",
        secondary: "bg-secondary text-secondary-foreground",
        destructive: "border-destructive/20 bg-destructive/10 text-destructive",
        success: "border-success/20 bg-success/10 text-success",
        warning:
          "border-warning/30 bg-warning/15 text-warning-foreground dark:text-warning",
        outline: "border-input bg-transparent text-foreground",
        ghost: "bg-muted text-muted-foreground",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

/* ── Card ────────────────────────────────────────────────────────────────── */

export const card = cva("rounded-xl text-card-foreground", {
  variants: {
    variant: {
      default: "border border-border bg-card shadow-xs",
      flat: "bg-card shadow-sm",
      muted: "bg-muted",
      ghost: "bg-transparent",
    },
  },
  defaultVariants: { variant: "default" },
});

export const cardHeader = "flex flex-col gap-1 p-5 pb-3";
export const cardTitle = "text-base font-semibold leading-snug tracking-tight";
export const cardDescription = "text-sm text-muted-foreground";
export const cardContent = "p-5 pt-0";
export const cardFooter = "flex items-center gap-2 p-5 pt-0";

/* ── Fields ──────────────────────────────────────────────────────────────── */

const fieldBase = [
  "flex w-full rounded-md border border-input bg-background text-foreground shadow-xs",
  "placeholder:text-muted-foreground/80 hover:border-foreground/25",
  "aria-invalid:border-destructive aria-invalid:focus-visible:ring-destructive/25",
  MOTION,
  FIELD_FOCUS,
  DISABLED,
];

export const input = cva([...fieldBase, "px-3"], {
  variants: {
    size: {
      sm: "h-8 text-xs",
      default: "h-9 text-sm",
      lg: "h-11 text-base",
    },
  },
  defaultVariants: { size: "default" },
});

export const textarea = cva([...fieldBase, "min-h-[80px] resize-y"], {
  variants: {
    size: {
      sm: "px-2.5 py-1.5 text-xs",
      default: "px-3 py-2 text-sm",
      lg: "px-4 py-3 text-base",
    },
  },
  defaultVariants: { size: "default" },
});

export const label =
  "text-sm font-medium leading-none text-foreground peer-disabled:cursor-not-allowed peer-disabled:opacity-70 data-[disabled]:opacity-70";

/* ── Separator, Skeleton ─────────────────────────────────────────────────── */

export const separator = cva("shrink-0 bg-border", {
  variants: {
    orientation: {
      horizontal: "h-px w-full",
      vertical: "h-full w-px",
    },
  },
  defaultVariants: { orientation: "horizontal" },
});

export const skeleton = "skeleton-shimmer rounded-md";

/* ── Alert ───────────────────────────────────────────────────────────────── */

export const alert = cva(
  "relative flex w-full gap-3 rounded-xl border p-4 text-sm [&>svg]:mt-0.5 [&>svg]:size-4 [&>svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-background text-foreground",
        destructive: "border-destructive/30 bg-destructive/5 text-destructive",
        success: "border-success/30 bg-success/5 text-success",
        warning:
          "border-warning/40 bg-warning/10 text-warning-foreground dark:text-warning",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

export const alertTitle = "font-medium leading-snug";
export const alertDescription = "text-sm opacity-90";

/* ── Avatar ──────────────────────────────────────────────────────────────── */

export const avatar = cva(
  "relative inline-flex shrink-0 overflow-hidden rounded-full bg-muted",
  {
    variants: {
      size: {
        sm: "size-7 text-[10px]",
        default: "size-9 text-xs",
        lg: "size-11 text-sm",
        xl: "size-14 text-base",
      },
    },
    defaultVariants: { size: "default" },
  },
);

export const avatarImage = "aspect-square size-full object-cover";
export const avatarFallback =
  "flex size-full items-center justify-center font-medium text-muted-foreground";

/* ── Checkbox ────────────────────────────────────────────────────────────── */

export const checkboxRoot =
  "group relative inline-flex cursor-pointer select-none items-center gap-2 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50";

export const checkboxControl = [
  "flex size-4 shrink-0 items-center justify-center rounded-[5px] border border-input bg-background shadow-xs",
  "data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground",
  "data-[state=indeterminate]:border-primary data-[state=indeterminate]:bg-primary data-[state=indeterminate]:text-primary-foreground",
  "data-[invalid]:border-destructive",
  MOTION,
  FOCUS_RING_PEER,
].join(" ");

export const checkboxIndicator = "size-3";
export const checkboxLabel = "text-sm font-medium leading-none";

/* ── Switch ──────────────────────────────────────────────────────────────── */

export const switchRoot =
  "group relative inline-flex cursor-pointer select-none items-center gap-2 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50";

export const switchControl = cva(
  [
    "relative inline-flex shrink-0 items-center rounded-full border border-transparent bg-input",
    "data-[state=checked]:bg-primary",
    MOTION,
    FOCUS_RING_PEER,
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

export const switchThumb = cva(
  [
    "pointer-events-none block translate-x-[2px] rounded-full bg-background shadow-sm ring-1 ring-black/5",
    MOTION,
  ],
  {
    variants: {
      size: {
        sm: "size-[18px] data-[state=checked]:translate-x-[18px]",
        default: "size-[24px] data-[state=checked]:translate-x-[22px]",
        lg: "size-[30px] data-[state=checked]:translate-x-[28px]",
      },
    },
    defaultVariants: { size: "default" },
  },
);

export const switchLabel = "text-sm font-medium leading-none";

/* ── Radio group ─────────────────────────────────────────────────────────── */

export const radioGroupRoot =
  "flex flex-col gap-2.5 data-[orientation=horizontal]:flex-row data-[orientation=horizontal]:gap-4";

export const radioGroupItem =
  "relative inline-flex cursor-pointer select-none items-center gap-2 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50";

export const radioGroupItemControl = [
  "flex size-4 shrink-0 items-center justify-center rounded-full border border-input bg-background shadow-xs",
  "after:size-1.5 after:scale-50 after:opacity-0 after:rounded-full after:bg-primary-foreground after:transition-[scale,opacity] after:content-['']",
  "data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:after:scale-100 data-[state=checked]:after:opacity-100",
  MOTION,
  FOCUS_RING_PEER,
].join(" ");

export const radioGroupItemText = "text-sm font-medium leading-none";

/* ── Tabs ────────────────────────────────────────────────────────────────── */

export const tabsRoot = "flex flex-col gap-3";

export const tabsList = cva("inline-flex items-center", {
  variants: {
    variant: {
      pill: "gap-1 self-start rounded-lg bg-muted p-1",
      underline: "gap-0 border-b border-border",
    },
  },
  defaultVariants: { variant: "pill" },
});

export const tabsTrigger = cva(
  [
    "inline-flex cursor-pointer items-center justify-center whitespace-nowrap text-sm font-medium text-muted-foreground hover:text-foreground",
    MOTION,
    FOCUS_RING,
    DISABLED,
  ],
  {
    variants: {
      variant: {
        pill: "rounded-md px-3 py-1.5 data-[selected]:bg-background data-[selected]:text-foreground data-[selected]:shadow-xs",
        underline:
          "-mb-px border-b-2 border-transparent px-3 py-2 data-[selected]:border-foreground data-[selected]:text-foreground",
      },
    },
    defaultVariants: { variant: "pill" },
  },
);

export const tabsContent = ["text-sm", FOCUS_RING].join(" ");

/* ── Accordion, Collapsible ──────────────────────────────────────────────── */

export const accordionRoot = "w-full divide-y divide-border";
export const accordionItem = "";

export const accordionTrigger = [
  "flex w-full cursor-pointer items-center justify-between gap-3 py-3.5 text-left text-sm font-medium",
  "[&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-muted-foreground [&>svg]:transition-transform data-[state=open]:[&>svg]:rotate-180",
  MOTION,
  FOCUS_RING,
  DISABLED,
].join(" ");

export const accordionContent =
  "overflow-hidden text-sm text-muted-foreground data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:fill-mode-forwards motion-reduce:data-[state=open]:animate-none motion-reduce:data-[state=closed]:animate-none";

export const accordionContentInner = "pb-4";

export const collapsibleRoot = "w-full";

export const collapsibleTrigger = [
  "inline-flex cursor-pointer items-center gap-2 text-sm font-medium",
  "[&>svg]:size-4 [&>svg]:transition-transform data-[state=open]:[&>svg]:rotate-180",
  FOCUS_RING,
  DISABLED,
].join(" ");

export const collapsibleContent =
  "overflow-hidden text-sm data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:fill-mode-forwards motion-reduce:data-[state=open]:animate-none motion-reduce:data-[state=closed]:animate-none";

/* ── Dialog ──────────────────────────────────────────────────────────────── */

export const dialogBackdrop =
  "fixed inset-0 z-50 bg-black/45 md:backdrop-blur-[3px] [-webkit-tap-highlight-color:transparent] data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:fill-mode-forwards data-[state=open]:[animation-duration:var(--theme-motion-overlay-duration,0.2s)] data-[state=closed]:[animation-duration:var(--theme-motion-overlay-duration,0.2s)] motion-reduce:data-[state=open]:animate-none motion-reduce:data-[state=closed]:animate-none";

export const dialogPositioner =
  "fixed inset-0 z-50 flex items-center justify-center p-4";

export const dialogContent = [
  "relative grid w-full max-w-lg gap-4 rounded-2xl border border-border bg-background p-6 text-foreground shadow-xl outline-none",
  OVERLAY_MOTION,
].join(" ");

export const dialogTitle = "text-lg font-semibold leading-snug tracking-tight";
export const dialogDescription = "text-sm text-muted-foreground";

export const dialogCloseTrigger = [
  "absolute right-4 top-4 inline-flex size-7 cursor-pointer items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground [&>svg]:size-4",
  MOTION,
  FOCUS_RING,
].join(" ");

/* ── Popover, Tooltip ────────────────────────────────────────────────────── */

export const popoverContent = [
  OVERLAY_SURFACE,
  "w-72 p-4",
  OVERLAY_MOTION,
].join(" ");

export const popoverTitle = "text-sm font-semibold";
export const popoverDescription = "text-sm text-muted-foreground";

export const tooltipContent = [
  "z-50 max-w-xs select-none rounded-md bg-foreground px-2.5 py-1 text-xs font-medium leading-snug text-background shadow-md",
  OVERLAY_MOTION,
].join(" ");

/* ── Progress ────────────────────────────────────────────────────────────── */

export const progressRoot = "flex w-full flex-col gap-1.5";
export const progressTrack =
  "h-2 w-full overflow-hidden rounded-full bg-secondary";
export const progressRange = [
  "h-full rounded-full bg-primary",
  "transition-[width] [--tw-duration:var(--theme-motion-overlay-duration,0.2s)] motion-reduce:transition-none",
].join(" ");
export const progressLabel = "text-sm font-medium";
export const progressValueText = "text-sm tabular-nums text-muted-foreground";
