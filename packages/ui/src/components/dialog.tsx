import { cn } from "@rinci/utils";
import { X } from "lucide-react";
import * as React from "react";
import { createPortal } from "react-dom";
import {
  focusInitial,
  useFirstId,
  useIsHydrated,
  useModalDialog,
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
import {
  DIALOG_SURFACE,
  FOCUS_RING,
  OVERLAY_BACKDROP,
  TOUCH_TARGET,
} from "./_styles.js";

interface DialogCtxValue {
  open: boolean;
  setOpen: (open: boolean) => void;
  triggerRef: React.RefObject<HTMLElement | null>;
  /** Ids of the rendered Title and Description, for aria-labelledby/-describedby. */
  titleId: string | undefined;
  registerTitleId: (id: string) => () => void;
  descriptionId: string | undefined;
  registerDescriptionId: (id: string) => () => void;
}

const DialogCtx = React.createContext<DialogCtxValue | null>(null);

function useDialogCtx() {
  const ctx = React.useContext(DialogCtx);
  if (!ctx) throw new Error("Dialog parts must be used within Dialog");
  return ctx;
}

type DialogRootProps = {
  open?: boolean | undefined;
  defaultOpen?: boolean | undefined;
  onOpenChange?: (open: boolean) => void;
  children?: React.ReactNode;
};

function DialogRoot({
  open,
  defaultOpen = false,
  onOpenChange,
  children,
}: DialogRootProps) {
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen);
  const triggerRef = React.useRef<HTMLElement | null>(null);
  const [titleId, registerTitleId] = useFirstId();
  const [descriptionId, registerDescriptionId] = useFirstId();
  const isOpen = open ?? internalOpen;
  const setOpen = React.useCallback(
    (next: boolean) => {
      if (open === undefined) setInternalOpen(next);
      onOpenChange?.(next);
    },
    [open, onOpenChange],
  );
  return (
    <DialogCtx.Provider
      value={{
        open: isOpen,
        setOpen,
        triggerRef,
        titleId,
        registerTitleId,
        descriptionId,
        registerDescriptionId,
      }}
    >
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

interface DialogTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
  children?: React.ReactNode;
}
const DialogTrigger = React.forwardRef<HTMLButtonElement, DialogTriggerProps>(
  ({ asChild, children, onClick, ...props }, ref) => {
    const { open, setOpen, triggerRef } = useDialogCtx();
    if (asChild && React.isValidElement(children)) {
      const child = children as React.ReactElement<{
        onClick?: (e: React.MouseEvent<HTMLElement>) => void;
      }>;
      return React.cloneElement(child, {
        onClick: (e: React.MouseEvent<HTMLElement>) => {
          triggerRef.current = e.currentTarget;
          child.props.onClick?.(e);
          if (!e.defaultPrevented) setOpen(!open);
        },
      });
    }
    return (
      <button
        ref={(node) => {
          triggerRef.current = node;
          if (typeof ref === "function") {
            ref(node);
            return;
          }
          if (ref) {
            ref.current = node;
          }
        }}
        type="button"
        onClick={(e) => {
          onClick?.(e);
          if (!e.defaultPrevented) setOpen(!open);
        }}
        {...props}
      >
        {children}
      </button>
    );
  },
);
DialogTrigger.displayName = "Dialog.Trigger";

interface DialogCloseProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
  children?: React.ReactNode;
}
const DialogClose = React.forwardRef<HTMLButtonElement, DialogCloseProps>(
  ({ asChild, children, onClick, ...props }, ref) => {
    const { setOpen } = useDialogCtx();
    if (asChild && React.isValidElement(children)) {
      const child = children as React.ReactElement<{
        onClick?: (e: React.MouseEvent<HTMLElement>) => void;
      }>;
      return React.cloneElement(child, {
        onClick: (e: React.MouseEvent<HTMLElement>) => {
          child.props.onClick?.(e);
          if (!e.defaultPrevented) setOpen(false);
        },
      });
    }
    return (
      <button
        ref={ref}
        type="button"
        onClick={(e) => {
          onClick?.(e);
          if (!e.defaultPrevented) setOpen(false);
        }}
        {...props}
      >
        {children}
      </button>
    );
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

interface DialogContentProps extends React.HTMLAttributes<HTMLDivElement> {
  hideClose?: boolean | undefined;
}
const DialogContent = React.forwardRef<HTMLDivElement, DialogContentProps>(
  ({ className, children, hideClose, ...props }, ref) => (
    <DialogContentInner
      ref={ref}
      className={className}
      hideClose={hideClose}
      {...props}
    >
      {children}
    </DialogContentInner>
  ),
);
DialogContent.displayName = "Dialog.Content";

const DialogContentInner = React.forwardRef<HTMLDivElement, DialogContentProps>(
  ({ className, children, hideClose, style, ...props }, ref) => {
    const { open, setOpen, triggerRef, titleId, descriptionId } =
      useDialogCtx();
    const reducedMotion = usePrefersReducedMotion();
    // Starts false so that nothing is portalled on the server.
    const [mounted, setMounted] = React.useState(false);
    const [isVisible, setIsVisible] = React.useState(false);
    const contentRef = React.useRef<HTMLDivElement | null>(null);
    const topLayerProps = useTopLayerProps();
    useModalDialog({
      isOpen: open,
      isMounted: mounted,
      contentRef,
      triggerRef,
      onEscape: () => setOpen(false),
    });

    React.useEffect(() => {
      const motionMs = reducedMotion
        ? 0
        : resolveMotionDurationMs(
            MOTION_VAR_OVERLAY_DURATION,
            MOTION_OVERLAY_DURATION_MS,
          );
      if (open) {
        setMounted(true);
        let raf2: number | null = null;
        const raf1 = window.requestAnimationFrame(() => {
          raf2 = window.requestAnimationFrame(() => {
            setIsVisible(true);
          });
        });
        return () => {
          window.cancelAnimationFrame(raf1);
          if (raf2 !== null) window.cancelAnimationFrame(raf2);
        };
      }

      setIsVisible(false);
      if (!mounted) {
        return;
      }
      const timeoutId = setTimeout(() => setMounted(false), motionMs);
      return () => clearTimeout(timeoutId);
    }, [open, mounted, reducedMotion]);

    React.useEffect(() => {
      if (!mounted || !isVisible) {
        return;
      }

      const content = contentRef.current;
      if (!content) {
        return;
      }

      // Don't yank focus away if the user already focused something inside
      // (e.g. tapped a field before the open animation settled).
      if (content.contains(document.activeElement)) {
        return;
      }

      focusInitial(content);
    }, [isVisible, mounted]);

    if (!mounted) return null;

    const state = isVisible ? "open" : "closed";

    return (
      <DialogPortal>
        <DialogOverlay
          {...topLayerProps}
          data-state={state}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setOpen(false);
            }
          }}
          style={overlayTransitionStyle("opacity", reducedMotion)}
          className={cn(
            MOTION_OVERLAY,
            "data-[state=open]:opacity-100 data-[state=closed]:opacity-0",
          )}
        />
        <div
          {...topLayerProps}
          ref={(node) => {
            contentRef.current = node;
            if (typeof ref === "function") {
              ref(node);
              return;
            }
            if (ref) {
              ref.current = node;
            }
          }}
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
          {!hideClose && (
            <DialogClose
              className={cn(
                TOUCH_TARGET,
                "absolute right-4 top-4 flex h-7 w-7 items-center justify-center rounded-lg text-muted-foreground hover:text-foreground active:text-foreground",
                MOTION_INTERACTIVE,
                FOCUS_RING,
              )}
            >
              <X className="h-4 w-4" />
              <span className="sr-only">Close</span>
            </DialogClose>
          )}
        </div>
      </DialogPortal>
    );
  },
);
DialogContentInner.displayName = "Dialog.ContentInner";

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

/** Registers a Title/Description id with the dialog while it is mounted. */
function useRegisteredId(
  ownId: string | undefined,
  register: ((id: string) => () => void) | undefined,
) {
  const generated = React.useId();
  const id = ownId ?? generated;
  React.useEffect(() => register?.(id), [id, register]);
  return id;
}

const DialogTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, id, ...props }, ref) => {
  const ctx = React.useContext(DialogCtx);
  const titleId = useRegisteredId(id, ctx?.registerTitleId);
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
  const ctx = React.useContext(DialogCtx);
  const descriptionId = useRegisteredId(id, ctx?.registerDescriptionId);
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
