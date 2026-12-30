import { cn } from "@rinci/utils";
import type { VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";
import * as React from "react";
import { Button as AriaButton, Link as AriaLink } from "react-aria-components";
import { buttonVariants } from "./_styles.js";

type AriaButtonProps = React.ComponentPropsWithoutRef<typeof AriaButton>;
type AriaLinkProps = React.ComponentPropsWithoutRef<typeof AriaLink>;

export interface ButtonProps
  extends
    Omit<AriaButtonProps, "className" | "children" | "isDisabled">,
    VariantProps<typeof buttonVariants> {
  href?: string;
  target?: string;
  rel?: string;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
  disabled?: boolean;
  isDisabled?: boolean;
}

const Button = React.forwardRef<
  HTMLButtonElement | HTMLAnchorElement,
  ButtonProps
>(
  (
    {
      className,
      variant,
      size,
      loading = false,
      leftIcon,
      rightIcon,
      children,
      disabled,
      isDisabled,
      href,
      target,
      rel,
      ...props
    },
    ref,
  ) => {
    const isDisabledState = disabled ?? isDisabled ?? false;
    const classes = cn(buttonVariants({ variant, size, className }));

    const content = (
      <>
        {loading ? (
          <Loader2 className="animate-spin" aria-hidden="true" />
        ) : (
          leftIcon
        )}
        {children}
        {!loading && rightIcon}
      </>
    );

    if (href) {
      return (
        <AriaLink
          {...(props as unknown as Omit<
            AriaLinkProps,
            "className" | "children" | "isDisabled"
          >)}
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={href}
          {...(target !== undefined ? { target } : {})}
          {...(rel !== undefined ? { rel } : {})}
          className={classes}
          isDisabled={isDisabledState || loading}
        >
          {content}
        </AriaLink>
      );
    }

    return (
      <AriaButton
        {...props}
        ref={ref as React.Ref<HTMLButtonElement>}
        className={classes}
        isDisabled={isDisabledState}
        isPending={loading}
      >
        {content}
      </AriaButton>
    );
  },
);

Button.displayName = "Button";

export { Button, buttonVariants };
