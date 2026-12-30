"use client";

import { cn } from "@rinci/utils";
import * as React from "react";
import { createPortal } from "react-dom";
import {
  createModalDialogContext,
  type ModalDialogRootProps,
  useModalDialog,
  useModalDialogState,
  useTopLayerProps,
} from "./_modal-dialog.js";
import {
  MOTION_DURATION_SLOW,
  MOTION_OVERLAY,
  MOTION_VAR_OVERLAY_DURATION,
  motionVar,
  overlayTransitionStyle,
  resolveMotionDurationMs,
  usePrefersReducedMotion,
} from "./_motion.js";
import { type PressButtonProps, renderPressButton } from "./_press-button.js";
import { mergeRefs } from "./_refs.js";
import {
  DIALOG_CHROME,
  NO_TOUCH_CALLOUT,
  OVERLAY_BACKDROP,
  SAFE_AREA,
} from "./_styles.js";

const DRAG_THRESHOLD_PX = 8;
const DRAG_DISMISS_FRACTION = 0.3;
const DRAG_VELOCITY_THRESHOLD = 0.5;
/** A sheet travels much further than a dialog scales, so it gets its own, longer timing. */
const DRAWER_MOTION_MS = 320;
const MOTION_VAR_DRAWER_DURATION = "--theme-motion-drawer-duration";
const MOTION_VAR_DRAWER_EASE = "--theme-motion-drawer-ease";
/** The iOS sheet curve: quick to respond, long gentle settle, same as vaul. */
const DRAWER_EASE = "cubic-bezier(0.32,0.72,0,1)";
/** Extra time before unmounting so the last frames of the exit are never cut. */
const UNMOUNT_BUFFER_MS = 60;
const DRAWER_PANEL_MOTION =
  "transition-[translate,scale,opacity,border-radius,box-shadow] [--tw-duration:var(--theme-motion-drawer-duration,0.32s)] [--tw-ease:var(--theme-motion-drawer-ease,cubic-bezier(0.32,0.72,0,1))] motion-reduce:transition-none";

function drawerTransitionStyle(
  property: string,
  reducedMotion: boolean,
): React.CSSProperties {
  return {
    ...overlayTransitionStyle(property, reducedMotion),
    transitionDuration: motionVar(
      MOTION_VAR_DRAWER_DURATION,
      `${DRAWER_MOTION_MS}ms`,
    ),
    transitionTimingFunction: motionVar(MOTION_VAR_DRAWER_EASE, DRAWER_EASE),
  };
}

/** How long a closed drawer stays mounted. */
function resolveExitMs(reducedMotion: boolean): number {
  if (reducedMotion) return 0;
  return (
    Math.max(
      resolveMotionDurationMs(
        MOTION_VAR_OVERLAY_DURATION,
        MOTION_DURATION_SLOW,
      ),
      resolveMotionDurationMs(MOTION_VAR_DRAWER_DURATION, DRAWER_MOTION_MS),
    ) + UNMOUNT_BUFFER_MS
  );
}

type DrawerSide = "bottom" | "top" | "left" | "right";
type DrawerBackdropVariant = "opaque" | "blur" | "transparent";

const [DrawerCtx, useDrawerCtx, useRegisteredId] =
  createModalDialogContext("Drawer");

function useDrawerDrag({
  side,
  open,
  isDismissable,
  setOpen,
}: {
  side: DrawerSide;
  open: boolean;
  isDismissable: boolean;
  setOpen: (open: boolean) => void;
}) {
  const popupRef = React.useRef<HTMLDivElement | null>(null);
  const isDraggingRef = React.useRef(false);
  const isActiveRef = React.useRef(false);
  const startPosRef = React.useRef(0);
  const lastPosRef = React.useRef(0);
  const lastTimeRef = React.useRef(0);
  const offsetRef = React.useRef(0);
  const velocityRef = React.useRef(0);
  const [dismissals, setDismissals] = React.useState(0);

  const isVertical = side === "top" || side === "bottom";

  const getPos = React.useCallback(
    (event: React.PointerEvent<HTMLDivElement>) =>
      isVertical ? event.clientY : event.clientX,
    [isVertical],
  );

  const clampOffset = React.useCallback(
    (delta: number) => {
      switch (side) {
        case "bottom":
        case "right":
          return Math.max(0, delta);
        case "top":
        case "left":
          return Math.min(0, delta);
        default:
          return delta;
      }
    },
    [side],
  );

  React.useEffect(() => {
    if (!open || !popupRef.current) return;
    popupRef.current.style.transform = "";
    popupRef.current.style.transition = "";
  }, [open]);

  const snapBack = React.useCallback(() => {
    const popup = popupRef.current;
    if (!popup) return;
    const clear = () => {
      popup.style.transition = "";
      popup.style.transform = "";
    };
    // Without a move there is no transition, so no transitionend to clear on.
    if (offsetRef.current === 0) {
      clear();
      return;
    }
    popup.style.transition = `transform ${motionVar(MOTION_VAR_DRAWER_DURATION, `${DRAWER_MOTION_MS}ms`)} ${motionVar(MOTION_VAR_DRAWER_EASE, DRAWER_EASE)}`;
    popup.style.transform = "translate3d(0, 0, 0)";
    popup.addEventListener("transitionend", clear, { once: true });
  }, []);

  // Still open after a dismissing drag means that the parent refused to close.
  React.useEffect(() => {
    if (dismissals > 0 && open) snapBack();
  }, [dismissals]);

  const onPointerDown = React.useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (!isDismissable) return;
      if (event.button !== 0) return;

      const target = event.target as HTMLElement;
      const dragSource = target.closest(
        "[data-slot='drawer-handle'], [data-slot='drawer-header'], [data-slot='drawer-footer']",
      );
      if (!dragSource) return;

      if (
        target.closest(
          "input, textarea, button, [role='button'], select, a, [data-slot='drawer-body']",
        )
      ) {
        return;
      }

      const pos = getPos(event);
      isDraggingRef.current = true;
      isActiveRef.current = false;
      startPosRef.current = pos;
      lastPosRef.current = pos;
      lastTimeRef.current = Date.now();
      offsetRef.current = 0;
      velocityRef.current = 0;
    },
    [getPos, isDismissable],
  );

  const onPointerMove = React.useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (!isDraggingRef.current || !popupRef.current) return;

      const currentPos = getPos(event);
      const rawDelta = currentPos - startPosRef.current;
      const delta = clampOffset(rawDelta);

      if (!isActiveRef.current) {
        if (Math.abs(rawDelta) < DRAG_THRESHOLD_PX) return;
        isActiveRef.current = true;
        popupRef.current.style.transition = "none";
        popupRef.current.setPointerCapture(event.pointerId);
      }

      offsetRef.current = delta;

      const now = Date.now();
      const elapsed = now - lastTimeRef.current;
      if (elapsed > 0) {
        velocityRef.current = (currentPos - lastPosRef.current) / elapsed;
        lastTimeRef.current = now;
        lastPosRef.current = currentPos;
      }

      popupRef.current.style.transform = isVertical
        ? `translate3d(0, ${delta}px, 0)`
        : `translate3d(${delta}px, 0, 0)`;
      event.preventDefault();
    },
    [clampOffset, getPos, isVertical],
  );

  const onPointerUp = React.useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (!isDraggingRef.current) return;
      isDraggingRef.current = false;

      const popup = popupRef.current;
      if (!popup || !isActiveRef.current) {
        isActiveRef.current = false;
        return;
      }
      isActiveRef.current = false;

      try {
        popup.releasePointerCapture(event.pointerId);
      } catch {}

      const dimension = isVertical ? popup.offsetHeight : popup.offsetWidth;
      const velocity =
        side === "bottom" || side === "right"
          ? velocityRef.current
          : -velocityRef.current;
      const shouldDismiss =
        velocity > DRAG_VELOCITY_THRESHOLD ||
        (velocity >= -DRAG_VELOCITY_THRESHOLD &&
          Math.abs(offsetRef.current) > dimension * DRAG_DISMISS_FRACTION);

      if (shouldDismiss) {
        // Keep the dragged offset; re-enabling the class transitions lets the
        // exit run from where the finger let go instead of snapping back.
        popup.style.transition = "";
        setOpen(false);
        setDismissals((count) => count + 1);
      } else {
        snapBack();
      }
    },
    [isVertical, setOpen, side, snapBack],
  );

  return {
    popupRef,
    dragHandlers: isDismissable
      ? {
          onPointerDown,
          onPointerMove,
          onPointerUp,
          onPointerCancel: onPointerUp,
        }
      : {},
  };
}

function DrawerRoot({ children, ...props }: ModalDialogRootProps) {
  return (
    <DrawerCtx.Provider value={useModalDialogState(props)}>
      {children}
    </DrawerCtx.Provider>
  );
}
DrawerRoot.displayName = "Drawer";

interface DrawerTriggerProps extends PressButtonProps {}

const DrawerTrigger = React.forwardRef<HTMLButtonElement, DrawerTriggerProps>(
  (props, ref) => {
    const { open, setOpen, triggerRef } = useDrawerCtx();
    const mergedRef = React.useMemo(
      () => mergeRefs(ref, triggerRef),
      [ref, triggerRef],
    );
    return renderPressButton(
      props,
      mergedRef,
      (event) => {
        triggerRef.current = event.currentTarget;
        setOpen(!open);
      },
      { "aria-haspopup": "dialog", "aria-expanded": open },
    );
  },
);
DrawerTrigger.displayName = "Drawer.Trigger";

interface DrawerCloseProps extends PressButtonProps {}

const DrawerClose = React.forwardRef<HTMLButtonElement, DrawerCloseProps>(
  (props, ref) => {
    const { setOpen } = useDrawerCtx();
    return renderPressButton(props, ref, () => setOpen(false));
  },
);
DrawerClose.displayName = "Drawer.Close";

interface DrawerPortalProps {
  children?: React.ReactNode;
}

function DrawerPortal({ children }: DrawerPortalProps) {
  const { open } = useDrawerCtx();
  const reducedMotion = usePrefersReducedMotion();
  // Starts false so that nothing is portalled on the server.
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    if (open) {
      setMounted(true);
      return;
    }
    const id = window.setTimeout(
      () => setMounted(false),
      resolveExitMs(reducedMotion),
    );
    return () => window.clearTimeout(id);
  }, [open, reducedMotion]);

  if (!mounted) return null;
  return createPortal(children, document.body);
}
DrawerPortal.displayName = "Drawer.Portal";

interface DrawerBackdropProps extends React.HTMLAttributes<HTMLDivElement> {
  state?: "open" | "closed";
  variant?: DrawerBackdropVariant;
}

function DrawerBackdrop({
  className,
  state,
  variant = "opaque",
  style,
  ...props
}: DrawerBackdropProps) {
  const { open } = useDrawerCtx();
  const reducedMotion = usePrefersReducedMotion();
  const drawerState = state ?? (open ? "open" : "closed");
  return (
    <div
      data-slot="drawer-backdrop"
      data-state={drawerState}
      className={cn(
        OVERLAY_BACKDROP,
        "min-h-dvh",
        variant === "opaque" && "md:backdrop-blur-none",
        variant === "blur" && "backdrop-blur-[3px]",
        variant === "transparent" && "bg-transparent md:backdrop-blur-none",
        MOTION_OVERLAY,
        // Fade the backdrop on the sheet's clock so both finish together.
        "[--tw-duration:var(--theme-motion-drawer-duration,0.32s)]",
        "data-[state=open]:opacity-100 data-[state=closed]:opacity-0",
        "supports-[-webkit-touch-callout:none]:absolute",
        className,
      )}
      {...props}
      style={{
        ...style,
        ...drawerTransitionStyle("opacity", reducedMotion),
      }}
    />
  );
}
DrawerBackdrop.displayName = "Drawer.Backdrop";

interface DrawerViewportProps extends React.HTMLAttributes<HTMLDivElement> {
  side?: DrawerSide;
}

function DrawerViewport({
  className,
  side = "bottom",
  ...props
}: DrawerViewportProps) {
  return (
    <div
      data-slot="drawer-content"
      className={cn(
        "pointer-events-none fixed inset-0 z-50 flex h-dvh w-full min-w-0",
        side === "bottom" && "items-end justify-center",
        side === "top" && "items-start justify-center",
        side === "left" && "items-stretch justify-start",
        side === "right" && "items-stretch justify-end",
        className,
      )}
      {...props}
    />
  );
}
DrawerViewport.displayName = "Drawer.Viewport";

interface DrawerPopupProps extends React.HTMLAttributes<HTMLDivElement> {
  side?: DrawerSide;
  state?: "open" | "closed";
  showHandle?: boolean;
}

const DrawerPopup = React.forwardRef<HTMLDivElement, DrawerPopupProps>(
  (
    {
      className,
      side = "bottom",
      state,
      showHandle = true,
      children,
      style,
      ...props
    },
    ref,
  ) => {
    const { open } = useDrawerCtx();
    const reducedMotion = usePrefersReducedMotion();
    const popupState = state ?? (open ? "open" : "closed");

    return (
      <div
        ref={ref}
        data-slot="drawer-dialog"
        data-placement={side}
        data-state={popupState}
        className={cn(
          DIALOG_CHROME,
          "border-0",
          "pointer-events-auto relative flex min-h-0 w-full flex-col px-4",
          "overflow-hidden overscroll-contain touch-none",
          NO_TOUCH_CALLOUT,
          "transform-gpu will-change-transform [backface-visibility:hidden]",
          DRAWER_PANEL_MOTION,
          "data-[state=open]:opacity-100 data-[state=closed]:opacity-0",
          "data-[state=closed]:shadow-none",
          side === "bottom" && [
            "w-full max-h-[85svh] rounded-t-lg rounded-b-none origin-bottom",
            SAFE_AREA.bottom,
            "data-[state=open]:translate-y-0 data-[state=open]:scale-100",
            "data-[state=closed]:translate-y-[calc(100%+0.5rem)] data-[state=closed]:scale-[0.985]",
          ],
          side === "top" && [
            "w-full max-h-[85svh] rounded-b-lg origin-top",
            SAFE_AREA.top,
            "data-[state=open]:translate-y-0 data-[state=open]:scale-100",
            "data-[state=closed]:-translate-y-[calc(100%+0.5rem)] data-[state=closed]:scale-[0.985]",
          ],
          side === "right" && [
            "h-full w-80 max-w-[100vw] rounded-l-lg origin-right",
            SAFE_AREA.top,
            SAFE_AREA.bottom,
            "pr-[max(1rem,env(safe-area-inset-right))]",
            "data-[state=open]:translate-x-0 data-[state=open]:scale-100",
            "data-[state=closed]:translate-x-[calc(100%+0.5rem)] data-[state=closed]:scale-[0.99]",
          ],
          side === "left" && [
            "h-full w-80 max-w-[100vw] rounded-r-lg origin-left",
            SAFE_AREA.top,
            SAFE_AREA.bottom,
            "pl-[max(1rem,env(safe-area-inset-left))]",
            "data-[state=open]:translate-x-0 data-[state=open]:scale-100",
            "data-[state=closed]:-translate-x-[calc(100%+0.5rem)] data-[state=closed]:scale-[0.99]",
          ],
          className,
        )}
        {...props}
        style={{
          ...style,
          ...drawerTransitionStyle(
            "translate, scale, opacity, border-radius, box-shadow",
            reducedMotion,
          ),
        }}
      >
        {showHandle && (side === "bottom" || side === "top") && (
          <DrawerHandle className="mt-3 mb-1" />
        )}
        {children}
      </div>
    );
  },
);
DrawerPopup.displayName = "Drawer.Popup";

interface DrawerContentProps extends DrawerPopupProps {
  viewportClassName?: string;
  backdrop?: DrawerBackdropVariant;
  isDismissable?: boolean;
  isKeyboardDismissDisabled?: boolean;
}

const DrawerContent = React.forwardRef<HTMLDivElement, DrawerContentProps>(
  (
    {
      className,
      viewportClassName,
      side = "bottom",
      backdrop = "blur",
      isDismissable = true,
      isKeyboardDismissDisabled = false,
      showHandle = true,
      children,
      ...props
    },
    ref,
  ) => {
    const { open, setOpen, triggerRef, titleId, descriptionId } =
      useDrawerCtx();
    const { popupRef, dragHandlers } = useDrawerDrag({
      side,
      open,
      isDismissable,
      setOpen,
    });
    const reducedMotion = usePrefersReducedMotion();
    const mergedRef = React.useMemo(
      () => mergeRefs(ref, popupRef),
      [ref, popupRef],
    );
    const topLayerProps = useTopLayerProps();
    const { isMounted, isVisible } = useModalDialog({
      isOpen: open,
      contentRef: popupRef,
      triggerRef,
      onEscape: () => {
        if (!isKeyboardDismissDisabled) setOpen(false);
      },
      reducedMotion,
      resolveExitMs,
    });

    if (!isMounted) return null;

    const state = isVisible ? "open" : "closed";

    return createPortal(
      <>
        <DrawerBackdrop
          {...topLayerProps}
          variant={backdrop}
          state={state}
          onClick={(event) => {
            if (event.target === event.currentTarget && isDismissable) {
              setOpen(false);
            }
          }}
        />
        <DrawerViewport
          {...topLayerProps}
          side={side}
          className={viewportClassName}
        >
          <DrawerPopup
            ref={mergedRef}
            role="dialog"
            aria-modal="true"
            // Name the dialog from Drawer.Title (and Drawer.Description);
            // explicit aria-* props passed in still win.
            aria-labelledby={titleId}
            aria-describedby={descriptionId}
            tabIndex={-1}
            side={side}
            state={state}
            showHandle={showHandle}
            className={className}
            onClick={(event) => event.stopPropagation()}
            {...dragHandlers}
            {...props}
          >
            {children}
          </DrawerPopup>
        </DrawerViewport>
      </>,
      document.body,
    );
  },
);
DrawerContent.displayName = "Drawer.Content";

function DrawerHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="drawer-header"
      className={cn("flex flex-col gap-1.5 pt-4 pb-2", className)}
      {...props}
    />
  );
}
DrawerHeader.displayName = "Drawer.Header";

function DrawerFooter({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="drawer-footer"
      className={cn("mt-auto flex flex-col gap-2 pt-2 pb-4", className)}
      {...props}
    />
  );
}
DrawerFooter.displayName = "Drawer.Footer";

function DrawerBody({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="drawer-body"
      className={cn(
        "min-h-0 flex-1 overflow-y-auto overscroll-contain py-2 text-sm leading-[1.43] text-muted-foreground",
        "[touch-action:pan-y] [-webkit-overflow-scrolling:touch]",
        className,
      )}
      {...props}
    />
  );
}
DrawerBody.displayName = "Drawer.Body";

function DrawerHandle({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      aria-hidden="true"
      data-slot="drawer-handle"
      className={cn(
        "flex shrink-0 items-center justify-center pb-2",
        className,
      )}
      {...props}
    >
      <div
        className="h-1.5 w-12 rounded-full bg-muted"
        data-slot="drawer-handle-bar"
      />
    </div>
  );
}
DrawerHandle.displayName = "Drawer.Handle";

const DrawerTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, id, ...props }, ref) => {
  const titleId = useRegisteredId(id, "title");
  return (
    <h2
      ref={ref}
      id={titleId}
      data-slot="drawer-heading"
      className={cn(
        "text-lg font-semibold leading-none tracking-tight",
        className,
      )}
      {...props}
    />
  );
});
DrawerTitle.displayName = "Drawer.Title";

const DrawerDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, id, ...props }, ref) => {
  const descriptionId = useRegisteredId(id, "description");
  return (
    <p
      ref={ref}
      id={descriptionId}
      data-slot="drawer-description"
      className={cn("text-sm text-muted-foreground leading-relaxed", className)}
      {...props}
    />
  );
});
DrawerDescription.displayName = "Drawer.Description";

const Drawer = Object.assign(DrawerRoot, {
  Trigger: DrawerTrigger,
  Portal: DrawerPortal,
  Backdrop: DrawerBackdrop,
  Viewport: DrawerViewport,
  Popup: DrawerPopup,
  Content: DrawerContent,
  Header: DrawerHeader,
  Body: DrawerBody,
  Footer: DrawerFooter,
  Handle: DrawerHandle,
  Title: DrawerTitle,
  Description: DrawerDescription,
  Close: DrawerClose,
});

export { Drawer };
