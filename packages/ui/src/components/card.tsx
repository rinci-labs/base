import { cn } from "@rinci/utils";
import type { VariantProps } from "class-variance-authority";
import * as React from "react";
import { MOTION_INTERACTIVE } from "./_motion.js";
import { mergeRefs } from "./_refs.js";
import { cardVariants, FOCUS_RING } from "./_styles.js";

const CONTROL =
  "a[href], button, input, select, textarea, summary, [contenteditable], [tabindex]";

const ROW_CLICKABLE = "cursor-pointer hover:bg-accent/50";
const ROW_FOCUS = cn(
  FOCUS_RING,
  "focus-visible:ring-inset focus-visible:ring-offset-0",
);

function clickOnKey(event: React.KeyboardEvent<HTMLElement>) {
  if (event.target !== event.currentTarget || event.defaultPrevented) return;
  if (event.key !== "Enter" && event.key !== " ") return;
  event.preventDefault();
  if (!event.repeat) event.currentTarget.click();
}

const ROW_BUTTON = { role: "button", tabIndex: 0, onKeyDown: clickOnKey };

/**
 * Keyboard access for a row with `onClick`. A button may not hold other
 * controls, so with a control in the row only its first child, the text, is the
 * button, and with a control in there too the row is left as it is.
 */
function useRowButton(
  ref: React.ForwardedRef<HTMLDivElement>,
  {
    onClick,
    onKeyDown,
    role,
    tabIndex,
  }: Pick<
    React.HTMLAttributes<HTMLDivElement>,
    "onClick" | "onKeyDown" | "role" | "tabIndex"
  >,
) {
  const rowRef = React.useRef<HTMLDivElement>(null);
  const mergedRef = React.useMemo(() => mergeRefs(ref, rowRef), [ref]);
  const [button, setButton] = React.useState<"row" | "text" | null>(null);
  // A caller that sets these already made the row a control.
  const isManaged =
    onClick !== undefined && role === undefined && tabIndex === undefined;

  React.useEffect(() => {
    const row = rowRef.current;
    const text = row?.firstElementChild;
    if (!isManaged || !row || !text) {
      setButton(null);
      return;
    }
    const controls = [...row.querySelectorAll(CONTROL)].filter(
      (control) => control !== text,
    );
    if (controls.length === 0) setButton("row");
    else setButton(controls.some((c) => text.contains(c)) ? null : "text");
  });

  return {
    rowProps: {
      ref: mergedRef,
      ...(button === "row"
        ? {
            ...ROW_BUTTON,
            onKeyDown: (event: React.KeyboardEvent<HTMLDivElement>) => {
              onKeyDown?.(event);
              clickOnKey(event);
            },
          }
        : {}),
    },
    textProps: button === "text" ? ROW_BUTTON : {},
    rowClass: cn(onClick && ROW_CLICKABLE, button === "row" && ROW_FOCUS),
    textClass: button === "text" ? ROW_FOCUS : undefined,
  };
}

export interface CardProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {}

const CardRoot = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(cardVariants({ variant }), className)}
      {...props}
    />
  ),
);
CardRoot.displayName = "Card";

interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Right-side element: icon, badge, button, etc. */
  action?: React.ReactNode;
}

const CardHeader = React.forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ className, children, action, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "flex items-start justify-between gap-2 px-5 pt-5",
        action && "pb-0",
        className,
      )}
      {...props}
    >
      <div className="flex flex-col gap-1.5 min-w-0">{children}</div>
      {action && <div className="shrink-0 text-muted-foreground">{action}</div>}
    </div>
  ),
);
CardHeader.displayName = "Card.Header";

const CardTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn(
      "text-base font-semibold leading-none tracking-tight",
      className,
    )}
    {...props}
  />
));
CardTitle.displayName = "Card.Title";

const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-sm text-muted-foreground leading-relaxed", className)}
    {...props}
  />
));
CardDescription.displayName = "Card.Description";

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("px-5 py-4", className)} {...props} />
));
CardContent.displayName = "Card.Content";

const CardSection = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("border-t px-5 py-4", className)} {...props} />
));
CardSection.displayName = "Card.Section";

interface CardRowProps extends React.HTMLAttributes<HTMLDivElement> {
  action?: React.ReactNode;
}

const CardRow = React.forwardRef<HTMLDivElement, CardRowProps>(
  ({ className, children, action, ...props }, ref) => {
    const { rowProps, textProps, rowClass, textClass } = useRowButton(
      ref,
      props,
    );
    return (
      <div
        {...props}
        {...rowProps}
        className={cn(
          "flex items-center justify-between gap-2 border-t px-5 py-3 text-sm",
          MOTION_INTERACTIVE,
          rowClass,
          className,
        )}
      >
        <span className={cn("min-w-0 flex-1", textClass)} {...textProps}>
          {children}
        </span>
        {action && (
          <span className="shrink-0 text-muted-foreground">{action}</span>
        )}
      </div>
    );
  },
);
CardRow.displayName = "Card.Row";

const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("border-t flex items-center px-5 py-4", className)}
    {...props}
  />
));
CardFooter.displayName = "Card.Footer";

const CardLayers = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "rounded-lg border border-border bg-card divide-y divide-border",
      "[&>*:first-child]:rounded-t-lg [&>*:last-child]:rounded-b-lg",
      className,
    )}
    {...props}
  />
));
CardLayers.displayName = "Card.Layers";

interface CardLayerHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  action?: React.ReactNode;
}

const CardLayerHeader = React.forwardRef<HTMLDivElement, CardLayerHeaderProps>(
  ({ className, children, action, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "flex items-center justify-between gap-2 px-4 py-3",
        "text-sm font-medium text-muted-foreground bg-muted/40",
        className,
      )}
      {...props}
    >
      <span>{children}</span>
      {action && <span className="shrink-0">{action}</span>}
    </div>
  ),
);
CardLayerHeader.displayName = "Card.LayerHeader";

const CardLayerBody = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("px-4 py-3 bg-card", className)} {...props} />
));
CardLayerBody.displayName = "Card.LayerBody";

interface CardLayerRowProps extends React.HTMLAttributes<HTMLDivElement> {
  action?: React.ReactNode;
}

const CardLayerRow = React.forwardRef<HTMLDivElement, CardLayerRowProps>(
  ({ className, children, action, ...props }, ref) => {
    const { rowProps, textProps, rowClass, textClass } = useRowButton(
      ref,
      props,
    );
    return (
      <div
        {...props}
        {...rowProps}
        className={cn(
          "flex items-center justify-between gap-2 px-4 py-3 text-sm bg-card",
          MOTION_INTERACTIVE,
          rowClass,
          className,
        )}
      >
        <span className={cn("min-w-0 flex-1", textClass)} {...textProps}>
          {children}
        </span>
        {action && (
          <span className="shrink-0 text-muted-foreground">{action}</span>
        )}
      </div>
    );
  },
);
CardLayerRow.displayName = "Card.LayerRow";

interface CardGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Small-caps label shown above the group */
  label?: string;
  /** Helper text shown below the group */
  hint?: string;
}

const CardGroup = React.forwardRef<HTMLDivElement, CardGroupProps>(
  ({ label, hint, className, children, ...props }, ref) => (
    <div ref={ref} className={cn("space-y-1.5", className)} {...props}>
      {label && (
        <p className="px-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
          {label}
        </p>
      )}
      <div className="rounded-lg border border-border bg-card divide-y [&>*:first-child]:rounded-t-lg [&>*:last-child]:rounded-b-lg">
        {children}
      </div>
      {hint && <p className="px-1 text-xs text-muted-foreground">{hint}</p>}
    </div>
  ),
);
CardGroup.displayName = "Card.Group";

interface CardGroupRowProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Left-side primary label */
  label?: string;
  /** Left-side secondary text under label */
  description?: string;
  /** Associates label with a form control */
  htmlFor?: string;
  /** Marks the field as required (adds red asterisk) */
  required?: boolean;
  /** Right-side element: toggle, badge, arrow, input, etc. */
  action?: React.ReactNode;
}

const CardGroupRow = React.forwardRef<HTMLDivElement, CardGroupRowProps>(
  (
    {
      label,
      description,
      htmlFor,
      required,
      action,
      children,
      className,
      ...props
    },
    ref,
  ) => {
    const { rowProps, textProps, rowClass, textClass } = useRowButton(
      ref,
      props,
    );
    return (
      <div
        {...props}
        {...rowProps}
        className={cn(
          "flex items-center gap-3 px-4 py-3 bg-card",
          MOTION_INTERACTIVE,
          rowClass,
          className,
        )}
      >
        {label ? (
          <div className={cn("min-w-0 flex-1", textClass)} {...textProps}>
            <label
              htmlFor={htmlFor}
              className={cn(
                "text-sm font-medium leading-none",
                htmlFor && "cursor-pointer",
              )}
            >
              {label}
              {required && (
                <span className="ml-1 text-destructive" aria-hidden>
                  *
                </span>
              )}
            </label>
            {description && (
              <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                {description}
              </p>
            )}
          </div>
        ) : (
          <div
            className={cn("min-w-0 flex-1 text-sm", textClass)}
            {...textProps}
          >
            {children}
          </div>
        )}
        {label && children && <div className="shrink-0">{children}</div>}
        {action && (
          <div className="shrink-0 text-muted-foreground">{action}</div>
        )}
      </div>
    );
  },
);
CardGroupRow.displayName = "Card.GroupRow";

const Card = Object.assign(CardRoot, {
  Header: CardHeader,
  Title: CardTitle,
  Description: CardDescription,
  Content: CardContent,
  Section: CardSection,
  Row: CardRow,
  Footer: CardFooter,
  /** Layered card root ? stacked sections divided by borders */
  Layers: CardLayers,
  LayerHeader: CardLayerHeader,
  LayerBody: CardLayerBody,
  LayerRow: CardLayerRow,
  /** Grouped rows with optional label/hint ? for settings, nav, and forms */
  Group: CardGroup,
  GroupRow: CardGroupRow,
});

export { Card };

export const Group = Object.assign(CardGroup, { Row: CardGroupRow });
