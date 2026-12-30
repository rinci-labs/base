import { cn } from "@rinci/utils";
import { X } from "lucide-react";
import * as React from "react";
import { createPortal } from "react-dom";
import { useIsHydrated } from "./_hydrated.js";
import {
  createModalDialogContext,
  type ModalDialogRootProps,
  useModalDialog,
  useModalDialogState,
  useTopLayerProps,
} from "./_modal-dialog.js";
import {
  MOTION_DIALOG_PANEL,
  MOTION_INTERACTIVE,
  MOTION_OVERLAY,
  MOTION_OVERLAY_DURATION_MS,
  MOTION_VAR_OVERLAY_DURATION,
  overlayTransitionStyle,
  resolveMotionDurationMs,
  usePrefersReducedMotion,
} from "./_motion.js";
import { type PressButtonProps, renderPressButton } from "./_press-button.js";
import { mergeRefs } from "./_refs.js";
import {
  DIALOG_SURFACE,
  FOCUS_RING,
  OVERLAY_BACKDROP,
  TOUCH_TARGET,
} from "./_styles.js";

const [DialogCtx, useDialogCtx, useRegisteredId] =
  createModalDialogContext("Dialog");

function DialogRoot({ children, ...props }: ModalDialogRootProps) {
  return (
    <DialogCtx.Provider value={useModalDialogState(props)}>
      {children}
    </DialogCtx.Provider>
  );
}
DialogRoot.displayName = "Dialog";

interface DialogOverlayProps extends React.HTMLAttributes<HTMLDivElement> {}
function DialogOverlay({ className, ...props }: DialogOverlayProps) {
  return (
    <div
      className={cn(
        OVERLAY_BACKDROP,
        "min-h-dvh supports-[-webkit-touch-callout:none]:absolute",
        className,
      )}
      {...props}
    />
  );
}

interface DialogTriggerProps extends PressButtonProps {}
const DialogTrigger = React.forwardRef<HTMLButtonElement, DialogTriggerProps>(
  (props, ref) => {
    const { open, setOpen, triggerRef } = useDialogCtx();
    const mergedRef = React.useMemo(
      () => mergeRefs(ref, triggerRef),
      [ref, triggerRef],
    );
    return renderPressButton(props, mergedRef, (event) => {
      triggerRef.current = event.currentTarget;
      setOpen(!open);
    });
  },
);
DialogTrigger.displayName = "Dialog.Trigger";

interface DialogCloseProps extends PressButtonProps {}
const DialogClose = React.forwardRef<HTMLButtonElement, DialogCloseProps>(
  (props, ref) => {
    const { setOpen } = useDialogCtx();
    return renderPressButton(props, ref, () => setOpen(false));
  },
);
DialogClose.displayName = "Dialog.Close";

interface DialogPortalProps {
  children?: React.ReactNode;
}
function DialogPortal({ children }: DialogPortalProps) {
  const isHydrated = useIsHydrated();
  return isHydrated ? createPortal(children, document.body) : null;
}

const resolveExitMs = (reducedMotion: boolean) =>
  reducedMotion
    ? 0
    : resolveMotionDurationMs(
        MOTION_VAR_OVERLAY_DURATION,
        MOTION_OVERLAY_DURATION_MS,
      );

const closeButtonClasses = /* @__PURE__ */ cn(
  TOUCH_TARGET,
  "absolute right-4 top-4 flex h-7 w-7 items-center justify-center rounded-lg text-muted-foreground hover:text-foreground active:text-foreground",
  MOTION_INTERACTIVE,
  FOCUS_RING,
);

interface DialogContentProps extends React.HTMLAttributes<HTMLDivElement> {
  hideClose?: boolean | undefined;
}
const DialogContent = React.forwardRef<HTMLDivElement, DialogContentProps>(
  ({ className, children, hideClose, style, ...props }, ref) => {
    const { open, setOpen, triggerRef, titleId, descriptionId } =
      useDialogCtx();
    const reducedMotion = usePrefersReducedMotion();
    const contentRef = React.useRef<HTMLDivElement | null>(null);
    const mergedRef = React.useMemo(() => mergeRefs(ref, contentRef), [ref]);
    const topLayerProps = useTopLayerProps();
    const { isMounted, isVisible } = useModalDialog({
      isOpen: open,
      contentRef,
      triggerRef,
      onEscape: () => setOpen(false),
      reducedMotion,
      resolveExitMs,
    });

    if (!isMounted) return null;

    const state = isVisible ? "open" : "closed";

    return (
      <DialogPortal>
        <DialogOverlay
          {...topLayerProps}
          data-state={state}
          onClick={(event) => {
            if (event.target === event.currentTarget) setOpen(false);
          }}
          style={overlayTransitionStyle("opacity", reducedMotion)}
          className={cn(
            MOTION_OVERLAY,
            "data-[state=open]:opacity-100 data-[state=closed]:opacity-0",
          )}
        />
        <div
          {...topLayerProps}
          ref={mergedRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={props["aria-label"] ? undefined : titleId}
          aria-describedby={descriptionId}
          tabIndex={-1}
          data-dialog-content="true"
          data-state={state}
          onClick={(event) => event.stopPropagation()}
          className={cn(
            DIALOG_SURFACE,
            MOTION_DIALOG_PANEL,
            "fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2",
            "w-[calc(100%-2rem)] max-w-lg max-h-[calc(100svh-4rem)] overflow-y-auto overscroll-contain p-6",
            className,
          )}
          {...props}
          style={{
            ...style,
            ...overlayTransitionStyle("opacity, scale", reducedMotion),
          }}
        >
          {children}
          {hideClose ? null : (
            <DialogClose className={closeButtonClasses}>
              <X className="h-4 w-4" />
              <span className="sr-only">Close</span>
            </DialogClose>
          )}
        </div>
      </DialogPortal>
    );
  },
);
DialogContent.displayName = "Dialog.Content";

function DialogHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("mb-4 flex flex-col space-y-1.5", className)}
      {...props}
    />
  );
}

function DialogFooter({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
        className,
      )}
      {...props}
    />
  );
}

const DialogTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, id, ...props }, ref) => {
  const titleId = useRegisteredId(id, "title");
  return (
    <h2
      ref={ref}
      id={titleId}
      className={cn(
        "text-lg font-semibold leading-none tracking-tight",
        className,
      )}
      {...props}
    />
  );
});
DialogTitle.displayName = "Dialog.Title";

const DialogDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, id, ...props }, ref) => {
  const descriptionId = useRegisteredId(id, "description");
  return (
    <p
      ref={ref}
      id={descriptionId}
      className={cn("text-sm text-muted-foreground leading-relaxed", className)}
      {...props}
    />
  );
});
DialogDescription.displayName = "Dialog.Description";

const Dialog = Object.assign(DialogRoot, {
  Trigger: DialogTrigger,
  Portal: DialogPortal,
  Overlay: DialogOverlay,
  Content: DialogContent,
  Header: DialogHeader,
  Footer: DialogFooter,
  Title: DialogTitle,
  Description: DialogDescription,
  Close: DialogClose,
});

export { Dialog };
