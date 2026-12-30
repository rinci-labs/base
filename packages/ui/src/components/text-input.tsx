"use client";

import { cn } from "@rinci/utils";
import type { VariantProps } from "class-variance-authority";
import * as React from "react";
import { fieldErrorClass, inputVariants } from "./_styles.js";

export interface InputProps
  extends
    Omit<React.InputHTMLAttributes<HTMLInputElement>, "size">,
    VariantProps<typeof inputVariants> {
  leftElement?: React.ReactNode;
  rightElement?: React.ReactNode;
  error?: boolean;
}

// Static literals so Tailwind's scanner sees every class; a runtime .replace() would not compile.
const inputSideOffset: Record<
  "sm" | "default" | "lg",
  { left: string; right: string }
> = {
  sm: { left: "left-2.5", right: "right-2.5" },
  default: { left: "left-3", right: "right-3" },
  lg: { left: "left-4", right: "right-4" },
};

const inputPadding: Record<
  "sm" | "default" | "lg",
  {
    withLeft: string;
    withoutLeft: string;
    withRight: string;
    withoutRight: string;
  }
> = {
  sm: {
    withLeft: "pl-8",
    withoutLeft: "pl-2.5",
    withRight: "pr-8",
    withoutRight: "pr-2.5",
  },
  default: {
    withLeft: "pl-9",
    withoutLeft: "pl-3",
    withRight: "pr-9",
    withoutRight: "pr-3",
  },
  lg: {
    withLeft: "pl-11",
    withoutLeft: "pl-4",
    withRight: "pr-11",
    withoutRight: "pr-4",
  },
};

const TextInput = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      type,
      size = "default",
      leftElement,
      rightElement,
      error,
      ...props
    },
    ref,
  ) => {
    const activeSize = (size ?? "default") as "sm" | "default" | "lg";
    const pad = inputPadding[activeSize];
    const sideOffset = inputSideOffset[activeSize];
    return (
      <div className="relative flex items-center w-full">
        {leftElement && (
          <div
            className={cn(
              "pointer-events-none absolute flex items-center text-muted-foreground [&_svg]:size-4",
              sideOffset.left,
            )}
          >
            {leftElement}
          </div>
        )}
        <input
          type={type}
          className={cn(
            inputVariants({ size }),
            leftElement ? pad.withLeft : pad.withoutLeft,
            rightElement ? pad.withRight : pad.withoutRight,
            fieldErrorClass(error),
            className,
          )}
          ref={ref}
          aria-invalid={error || undefined}
          {...props}
        />
        {rightElement && (
          <div
            className={cn(
              "absolute flex items-center text-muted-foreground [&_svg]:size-4",
              sideOffset.right,
            )}
          >
            {rightElement}
          </div>
        )}
      </div>
    );
  },
);
TextInput.displayName = "Input";

export { inputVariants, TextInput };
