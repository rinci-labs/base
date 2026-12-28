import { cn } from "@rinci/utils";
import { ChevronDown } from "lucide-react";
import * as React from "react";
import {
  Button,
  Disclosure,
  DisclosurePanel,
  DisclosureStateContext,
} from "react-aria-components";
import { MOTION_COLLAPSE, MOTION_INTERACTIVE } from "./_motion.js";
import { CONTROL_LABEL, FOCUS_RING } from "./_styles.js";

interface CollapsibleRootProps extends React.ComponentPropsWithoutRef<
  typeof Disclosure
> {
  /** Alias of `isExpanded`. */
  open?: boolean;
  /** Alias of `defaultExpanded`. */
  defaultOpen?: boolean;
  /** Alias of `onExpandedChange`. */
  onOpenChange?: (open: boolean) => void;
  /** Alias of `isDisabled`. */
  disabled?: boolean;
}

const CollapsibleRoot = React.forwardRef<HTMLDivElement, CollapsibleRootProps>(
  (
    {
      className,
      open,
      defaultOpen,
      onOpenChange,
      onExpandedChange,
      disabled,
      ...props
    },
    ref,
  ) => (
    <Disclosure
      ref={ref}
      className={cn("group", className)}
      {...props}
      {...(open !== undefined ? { isExpanded: open } : {})}
      {...(defaultOpen !== undefined ? { defaultExpanded: defaultOpen } : {})}
      {...(disabled !== undefined ? { isDisabled: disabled } : {})}
      onExpandedChange={(value) => {
        onExpandedChange?.(value);
        onOpenChange?.(value);
      }}
    />
  ),
);
CollapsibleRoot.displayName = "Collapsible";

type CollapsibleTriggerProps = Omit<
  React.ComponentPropsWithoutRef<typeof Button>,
  "children"
> & {
  children?: React.ReactNode;
};

const CollapsibleTrigger = React.forwardRef<
  HTMLButtonElement,
  CollapsibleTriggerProps
>(({ className, children, ...props }, ref) => {
  const isExpanded = React.useContext(DisclosureStateContext)?.isExpanded;
  return (
    <Button
      ref={ref}
      slot="trigger"
      className={cn(
        "group flex w-full cursor-pointer items-center justify-between rounded-md py-3",
        CONTROL_LABEL,
        MOTION_INTERACTIVE,
        FOCUS_RING,
        "data-[hovered]:underline",
        className,
      )}
      {...props}
    >
      {children}
      <ChevronDown
        className={cn(
          "h-4 w-4 shrink-0 text-muted-foreground",
          MOTION_INTERACTIVE,
          isExpanded && "rotate-180",
        )}
      />
    </Button>
  );
});
CollapsibleTrigger.displayName = "Collapsible.Trigger";

const CollapsibleContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof DisclosurePanel>
>(({ className, children, ...props }, ref) => {
  const isExpanded = React.useContext(DisclosureStateContext)?.isExpanded;
  return (
    <DisclosurePanel
      ref={ref}
      className={cn(
        // A plain `grid` would show a panel that is only `hidden`.
        "text-sm text-muted-foreground [&:not([hidden])]:grid",
        MOTION_COLLAPSE,
        isExpanded
          ? "grid-rows-[1fr] opacity-100"
          : "grid-rows-[0fr] opacity-0",
      )}
      {...props}
    >
      <div className="min-h-0 overflow-hidden">
        <div className={cn(className)}>{children}</div>
      </div>
    </DisclosurePanel>
  );
});
CollapsibleContent.displayName = "Collapsible.Content";

export const Collapsible = Object.assign(CollapsibleRoot, {
  Trigger: CollapsibleTrigger,
  Content: CollapsibleContent,
});
