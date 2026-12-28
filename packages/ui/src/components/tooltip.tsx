import { cn } from "@rinci/utils";
import * as React from "react";
import {
  Focusable,
  Tooltip as TooltipPrimitive,
  TooltipTrigger as TooltipTriggerPrimitive,
} from "react-aria-components";
import { MOTION_OVERLAY_RAC } from "./_motion.js";
import { toOverlayPlacement } from "./_placement.js";
import { TOOLTIP_SURFACE } from "./_styles.js";

type TooltipProviderProps = {
  /** Milliseconds before a tooltip opens. Default 400. */
  delay?: number;
  /** Alias of `delay`. */
  delayDuration?: number;
  children: React.ReactNode;
};

const TooltipDelayCtx = React.createContext(400);

function TooltipProvider({
  delay,
  delayDuration,
  children,
}: TooltipProviderProps) {
  return (
    <TooltipDelayCtx.Provider value={delay ?? delayDuration ?? 400}>
      {children}
    </TooltipDelayCtx.Provider>
  );
}

interface TooltipTriggerMarkerProps extends React.HTMLAttributes<HTMLElement> {
  asChild?: boolean;
  children: React.ReactNode;
}

function TooltipTriggerMarker(_props: TooltipTriggerMarkerProps) {
  return null;
}
TooltipTriggerMarker.displayName = "Tooltip.Trigger";

interface TooltipContentMarkerProps extends React.ComponentPropsWithoutRef<
  typeof TooltipPrimitive
> {
  side?: "top" | "right" | "bottom" | "left";
  align?: "start" | "center" | "end";
  sideOffset?: number;
  children: React.ReactNode;
}

function TooltipContentMarker(_props: TooltipContentMarkerProps) {
  return null;
}
TooltipContentMarker.displayName = "Tooltip.Content";

function TooltipRoot({ children }: { children: React.ReactNode }) {
  const delay = React.useContext(TooltipDelayCtx);
  let triggerProps: TooltipTriggerMarkerProps | null = null;
  let contentProps: TooltipContentMarkerProps | null = null;

  for (const child of React.Children.toArray(children)) {
    if (!React.isValidElement(child)) continue;
    if (child.type === TooltipTriggerMarker) {
      triggerProps = child.props as TooltipTriggerMarkerProps;
    }
    if (child.type === TooltipContentMarker) {
      contentProps = child.props as TooltipContentMarkerProps;
    }
  }

  if (!triggerProps || !contentProps) {
    return null;
  }

  // `Focusable` types its child as a DOM element, which the check below ensures.
  const child = (
    triggerProps.asChild ? (
      React.Children.only(triggerProps.children)
    ) : (
      <button type="button">{triggerProps.children}</button>
    )
  ) as React.ReactElement<React.DOMAttributes<HTMLElement>, string>;
  // A bare DOM element never receives TooltipTrigger's focus and hover
  // handlers; Focusable wires them up.
  const triggerNode =
    typeof child.type === "string" ? <Focusable>{child}</Focusable> : child;

  return (
    <TooltipTriggerPrimitive delay={delay}>
      {triggerNode}
      <TooltipPrimitive
        offset={contentProps.sideOffset ?? 6}
        placement={toOverlayPlacement(
          contentProps.side ?? "top",
          contentProps.align,
        )}
        className={cn(
          TOOLTIP_SURFACE,
          MOTION_OVERLAY_RAC,
          contentProps.className,
        )}
      >
        {contentProps.children}
      </TooltipPrimitive>
    </TooltipTriggerPrimitive>
  );
}
TooltipRoot.displayName = "Tooltip";

const Tooltip = Object.assign(TooltipRoot, {
  Provider: TooltipProvider,
  Trigger: TooltipTriggerMarker,
  Content: TooltipContentMarker,
});

export { Tooltip };
