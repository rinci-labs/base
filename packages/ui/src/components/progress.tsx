import { cn } from "@rinci/utils";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { ProgressBar } from "react-aria-components";
import { MOTION_INTERACTIVE } from "./_motion.js";

const progressVariants = cva("relative w-full overflow-hidden rounded-full", {
  variants: {
    size: {
      sm: "h-1",
      default: "h-1.5",
      md: "h-2",
      lg: "h-3",
    },
    variant: {
      default: "[&_.progress-fill]:bg-foreground",
      success: "[&_.progress-fill]:bg-success",
      warning: "[&_.progress-fill]:bg-warning",
      destructive: "[&_.progress-fill]:bg-destructive",
    },
  },
  defaultVariants: {
    size: "default",
    variant: "default",
  },
});

export interface ProgressProps
  extends
    Omit<React.ComponentPropsWithoutRef<typeof ProgressBar>, "value">,
    VariantProps<typeof progressVariants> {
  value?: number | undefined;
  /** Alias of `maxValue`. */
  max?: number;
}

const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  ({ className, value, size, variant, max, ...props }, ref) => (
    <ProgressBar
      ref={ref}
      value={value ?? 0}
      className={cn(progressVariants({ size, variant }), className)}
      {...props}
      {...(max !== undefined ? { maxValue: max } : {})}
    >
      {({ percentage, isIndeterminate }) => (
        <>
          <div className="h-full w-full rounded-full bg-secondary" />
          <div
            className={cn(
              "progress-fill absolute inset-0 rounded-full",
              MOTION_INTERACTIVE,
              isIndeterminate &&
                "w-full animate-pulse motion-reduce:animate-none motion-reduce:opacity-50",
            )}
            {...(isIndeterminate
              ? {}
              : {
                  style: {
                    transform: `translateX(${(percentage ?? 0) - 100}%)`,
                  },
                })}
          />
        </>
      )}
    </ProgressBar>
  ),
);
Progress.displayName = "Progress";

export { Progress, progressVariants };
