import { cn } from "@rinci/utils";
import type { VariantProps } from "class-variance-authority";
import { Check, Minus } from "lucide-react";
import * as React from "react";
import {
  Checkbox as CheckboxPrimitive,
  composeRenderProps,
} from "react-aria-components";
import { MOTION_INTERACTIVE } from "./_motion.js";
import {
  CONTROL_LABEL,
  CONTROL_ROOT,
  checkboxVariants,
  DISABLED_DATA,
  FOCUS_RING_SHOWN,
  FOCUS_RING_SHOWN_INVALID,
  fieldErrorClass,
} from "./_styles.js";

type CheckboxPrimitiveProps = React.ComponentPropsWithoutRef<
  typeof CheckboxPrimitive
>;

export interface CheckboxProps
  extends
    Omit<CheckboxPrimitiveProps, "children">,
    VariantProps<typeof checkboxVariants> {
  error?: boolean;
  children?: React.ReactNode;
  /** Alias of `isSelected`. */
  checked?: boolean;
  /** Alias of `defaultSelected`. */
  defaultChecked?: boolean;
  /** Alias of `onChange`. */
  onCheckedChange?: (checked: boolean) => void;
  /** Alias of `isDisabled`. */
  disabled?: boolean;
}

const Checkbox = React.forwardRef<HTMLLabelElement, CheckboxProps>(
  (
    {
      className,
      size = "default",
      error,
      children,
      checked,
      defaultChecked,
      onCheckedChange,
      disabled,
      onChange,
      ...props
    },
    ref,
  ) => (
    <CheckboxPrimitive
      ref={ref}
      className={composeRenderProps(className, (nextClassName, renderProps) =>
        cn(
          CONTROL_ROOT,
          DISABLED_DATA,
          renderProps.isDisabled && "cursor-not-allowed opacity-50",
          nextClassName,
        ),
      )}
      // React Aria drops unknown attributes such as aria-invalid; isInvalid
      // sets it on the input.
      {...(error ? { isInvalid: true } : {})}
      {...props}
      {...(checked !== undefined ? { isSelected: checked } : {})}
      {...(defaultChecked !== undefined
        ? { defaultSelected: defaultChecked }
        : {})}
      {...(disabled !== undefined ? { isDisabled: disabled } : {})}
      onChange={(value) => {
        onChange?.(value);
        onCheckedChange?.(value);
      }}
    >
      {({
        isSelected,
        isIndeterminate,
        isHovered,
        isPressed,
        isFocusVisible,
      }) => {
        const isFilled = isSelected || isIndeterminate;
        const Icon = isIndeterminate ? Minus : Check;
        return (
          <>
            <div
              className={cn(
                checkboxVariants({ size }),
                isFocusVisible &&
                  (error ? FOCUS_RING_SHOWN_INVALID : FOCUS_RING_SHOWN),
                isFilled && "border-primary bg-primary text-primary-foreground",
                isHovered && !isFilled && "border-muted-foreground",
                isPressed && "scale-[0.92]",
                fieldErrorClass(error && !isFilled),
              )}
            >
              <Icon
                className={cn(
                  MOTION_INTERACTIVE,
                  isFilled ? "scale-100 opacity-100" : "scale-50 opacity-0",
                )}
                strokeWidth={3}
                aria-hidden="true"
              />
            </div>
            {children && <span className={CONTROL_LABEL}>{children}</span>}
          </>
        );
      }}
    </CheckboxPrimitive>
  ),
);
Checkbox.displayName = "Checkbox";

export { Checkbox, checkboxVariants };
