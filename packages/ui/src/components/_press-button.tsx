import * as React from "react";

export interface PressButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
  children?: React.ReactNode;
}

type ClickHandler = (event: React.MouseEvent<HTMLElement>) => void;

/**
 * A button, or with `asChild` its only element child, that runs `onPress`
 * after the caller's `onClick` unless that prevented the default.
 */
export function renderPressButton(
  { asChild, children, onClick, ...props }: PressButtonProps,
  ref: React.Ref<HTMLButtonElement> | undefined,
  onPress: ClickHandler,
  extraProps?: { "aria-haspopup": "dialog"; "aria-expanded": boolean },
): React.ReactElement {
  if (asChild && React.isValidElement(children)) {
    const child = children as React.ReactElement<{ onClick?: ClickHandler }>;
    return React.cloneElement(child, {
      ...extraProps,
      onClick: (event: React.MouseEvent<HTMLElement>) => {
        child.props.onClick?.(event);
        if (!event.defaultPrevented) onPress(event);
      },
    });
  }
  return (
    <button
      ref={ref}
      type="button"
      {...extraProps}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) onPress(event);
      }}
      {...props}
    >
      {children}
    </button>
  );
}
