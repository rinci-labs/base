import { cn } from "@rinci/utils";
import * as React from "react";
import {
  Dialog as AriaDialog,
  DialogTrigger as AriaDialogTrigger,
  Popover as AriaPopover,
  type PopoverProps as AriaPopoverProps,
  OverlayArrow,
  Pressable,
} from "react-aria-components";
import { useDismissOnOutsidePress } from "./_dismiss.js";
import {
  type OverlayAlign,
  type OverlaySide,
  toOverlayPlacement,
} from "./_placement.js";
import {
  MOTION_OVERLAY_POSITIONER,
  MOTION_OVERLAY_RAC_SLIDE,
} from "./_motion.js";
import { type PressButtonProps, renderPressButton } from "./_press-button.js";
import { readSlots } from "./_slots.js";
import { OVERLAY_PANEL } from "./_styles.js";

/** Marks the trigger so outside-press dismissal can skip it. */
const TRIGGER_ATTR = "data-rinci-popover-trigger";

interface PopoverRootProps {
  open?: boolean | undefined;
  defaultOpen?: boolean | undefined;
  onOpenChange?: (open: boolean) => void;
  children?: React.ReactNode;
}

interface PopoverTriggerProps {
  asChild?: boolean;
  children?: React.ReactNode;
}

function PopoverTrigger(_props: PopoverTriggerProps) {
  return null;
}
PopoverTrigger.displayName = "Popover.Trigger";

interface PopoverContentProps extends Omit<
  AriaPopoverProps,
  "children" | "className" | "offset"
> {
  showArrow?: boolean;
  side?: OverlaySide;
  align?: OverlayAlign;
  sideOffset?: number;
  /** Non-modal popovers behave like dropdowns. Modal popovers trap focus with an underlay. */
  isNonModal?: boolean;
  className?: string;
  children?: React.ReactNode;
}

function PopoverContent(_props: PopoverContentProps) {
  return null;
}
PopoverContent.displayName = "Popover.Content";

interface PopoverCloseProps extends PressButtonProps {}

/** Supplied by the root so content can dismiss the popover. */
const PopoverCloseCtx = React.createContext<(() => void) | null>(null);

/**
 * Dismisses the popover from inside its content.
 *
 * Used outside a Popover it renders its children inert rather than throwing,
 * so a shared content component can be reused in a non-popover context.
 */
const PopoverClose = React.forwardRef<HTMLButtonElement, PopoverCloseProps>(
  (props, ref) => {
    const close = React.useContext(PopoverCloseCtx);
    return renderPressButton(props, ref, () => close?.());
  },
);
PopoverClose.displayName = "Popover.Close";

function PopoverRoot({
  open,
  defaultOpen,
  onOpenChange,
  children,
}: PopoverRootProps) {
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen ?? false);
  const popoverRef = React.useRef<HTMLElement | null>(null);
  const dialogRef = React.useRef<HTMLElement | null>(null);

  const isOpen = open ?? internalOpen;
  const setOpen = React.useCallback(
    (next: boolean) => {
      if (open === undefined) setInternalOpen(next);
      onOpenChange?.(next);
    },
    [onOpenChange, open],
  );

  const close = React.useCallback(() => setOpen(false), [setOpen]);
  const isOwnElement = React.useCallback(
    (target: Element) =>
      popoverRef.current?.contains(target) === true ||
      target.closest(`[${TRIGGER_ATTR}]`) !== null,
    [],
  );
  const onContentPress = useDismissOnOutsidePress(isOpen, isOwnElement, close);

  const [triggerProps, contentProps] = readSlots(
    children,
    PopoverTrigger,
    PopoverContent,
  );
  if (!triggerProps || !contentProps) return null;

  const {
    showArrow,
    side,
    align,
    sideOffset,
    isNonModal = true,
    className,
    children: contentChildren,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledby,
    ...popoverProps
  } = contentProps;

  const placement = toOverlayPlacement(side, align);
  const offset = sideOffset ?? (showArrow ? 12 : 8);

  return (
    <AriaDialogTrigger isOpen={isOpen} onOpenChange={setOpen}>
      <Pressable>
        {triggerProps.asChild ? (
          (React.cloneElement(
            React.Children.only(triggerProps.children) as React.ReactElement<
              Record<string, unknown>
            >,
            { [TRIGGER_ATTR]: "" },
          ) as never)
        ) : (
          <button type="button" {...{ [TRIGGER_ATTR]: "" }}>
            {triggerProps.children}
          </button>
        )}
      </Pressable>
      <AriaPopover
        {...popoverProps}
        ref={popoverRef}
        // Keeps the scroll position when React Aria measures the space again.
        scrollRef={dialogRef}
        isNonModal={isNonModal}
        placement={placement}
        offset={offset}
        className={cn(MOTION_OVERLAY_POSITIONER, MOTION_OVERLAY_RAC_SLIDE)}
      >
        {showArrow ? (
          <OverlayArrow className="group">
            <svg
              width={12}
              height={12}
              viewBox="0 0 12 12"
              className="block fill-popover stroke-[var(--color-border)] stroke-1 group-placement-bottom:rotate-180 group-placement-left:-rotate-90 group-placement-right:rotate-90"
            >
              <path d="M0 0 L6 6 L12 0" />
            </svg>
          </OverlayArrow>
        ) : null}
        {/*
         * A non-modal popover only gets role="dialog", focus management and
         * Escape from a Dialog inside it. The surface sits on the dialog so
         * layout classes reach the content and scrolling does not clip the arrow.
         */}
        <AriaDialog
          ref={dialogRef}
          onPointerDownCapture={onContentPress}
          className={cn(OVERLAY_PANEL, "p-4", className)}
          {...(ariaLabel !== undefined ? { "aria-label": ariaLabel } : {})}
          {...(ariaLabelledby !== undefined
            ? { "aria-labelledby": ariaLabelledby }
            : {})}
        >
          <PopoverCloseCtx.Provider value={close}>
            {contentChildren}
          </PopoverCloseCtx.Provider>
        </AriaDialog>
      </AriaPopover>
    </AriaDialogTrigger>
  );
}

interface PopoverComponent {
  (props: PopoverRootProps): React.ReactElement | null;
  Trigger: typeof PopoverTrigger;
  Content: typeof PopoverContent;
  Close: typeof PopoverClose;
  Anchor: React.FC<{ children?: React.ReactNode }>;
}

const Popover = Object.assign(PopoverRoot, {
  Trigger: PopoverTrigger,
  Content: PopoverContent,
  Close: PopoverClose,
  Anchor: ({ children }: { children?: React.ReactNode }) => <>{children}</>,
}) as PopoverComponent;

export { Popover };
