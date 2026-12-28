import { cn } from "@rinci/utils";
import type { VariantProps } from "class-variance-authority";
import * as React from "react";
import {
  composeRenderProps,
  Switch as SwitchPrimitive,
} from "react-aria-components";
import {
  CONTROL_LABEL,
  CONTROL_ROOT,
  DISABLED_DATA,
  FOCUS_RING_SHOWN,
  switchThumbVariants,
  switchTrackVariants,
} from "./_styles.js";

type SwitchPrimitiveProps = React.ComponentPropsWithoutRef<
  typeof SwitchPrimitive
>;

export interface SwitchProps
  extends
    Omit<SwitchPrimitiveProps, "children">,
    VariantProps<typeof switchTrackVariants> {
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

const Switch = React.forwardRef<HTMLLabelElement, SwitchProps>(
  (
    {
      className,
      size = "default",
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
    <SwitchPrimitive
      ref={ref}
      className={composeRenderProps(className, (nextClassName, renderProps) =>
        cn(
          CONTROL_ROOT,
          DISABLED_DATA,
          renderProps.isDisabled && "cursor-not-allowed opacity-50",
          nextClassName,
        ),
      )}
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
      {({ isSelected, isHovered, isPressed, isFocusVisible }) => (
        <>
          <div
            className={cn(
              switchTrackVariants({ size }),
              isSelected ? "bg-primary" : "bg-input",
              isHovered && (isSelected ? "bg-primary/90" : "bg-input/80"),
              isPressed && "scale-[0.96]",
              isFocusVisible && FOCUS_RING_SHOWN,
            )}
          >
            <span
              className={switchThumbVariants({
                size,
                selected: isSelected,
              })}
            />
          </div>
          {children && <span className={CONTROL_LABEL}>{children}</span>}
        </>
      )}
    </SwitchPrimitive>
  ),
);
Switch.displayName = "Switch";

export { Switch, switchTrackVariants };
