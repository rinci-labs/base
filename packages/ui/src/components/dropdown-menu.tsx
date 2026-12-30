import { cn } from "@rinci/utils";
import { Check, ChevronRight } from "lucide-react";
import * as React from "react";
import {
  Button as AriaButton,
  Menu as AriaMenu,
  MenuItem as AriaMenuItem,
  type MenuItemProps as AriaMenuItemProps,
  type MenuProps as AriaMenuProps,
  MenuSection as AriaMenuSection,
  type MenuSectionProps as AriaMenuSectionProps,
  MenuTrigger as AriaMenuTrigger,
  type MenuTriggerProps as AriaMenuTriggerProps,
  SubmenuTrigger as AriaSubmenuTrigger,
  Collection,
  composeRenderProps,
  Header,
  Popover,
  Pressable,
  Separator,
  type SeparatorProps,
  type SubmenuTriggerProps,
} from "react-aria-components";
import { MOTION_OVERLAY_RAC } from "./_motion.js";
import {
  type OverlayAlign,
  type OverlaySide,
  toOverlayPlacement,
} from "./_placement.js";
import { readSlots } from "./_slots.js";
import {
  MENU_ITEM,
  MENU_LABEL,
  MENU_SEPARATOR,
  OVERLAY_SURFACE,
} from "./_styles.js";
import { Button } from "./button.js";

/** React Aria builds its collection through this static, so wrappers copy it. */
function inheritCollectionNode(target: object, source: object) {
  if ("getCollectionNode" in source)
    Object.assign(target, { getCollectionNode: source.getCollectionNode });
}

export interface DropdownRootProps extends Omit<
  AriaMenuTriggerProps,
  "children"
> {
  children?: React.ReactNode;
  /** Stops the trigger from opening the menu (forwarded to React Aria). */
  isDisabled?: boolean;
}

export interface DropdownTriggerProps {
  asChild?: boolean;
  children?: React.ReactNode;
}

function DropdownMenuTrigger(_props: DropdownTriggerProps) {
  return null;
}
DropdownMenuTrigger.displayName = "DropdownMenu.Trigger";

export interface DropdownContentProps extends React.HTMLAttributes<HTMLDivElement> {
  side?: OverlaySide;
  align?: OverlayAlign;
  sideOffset?: number;
  menuClassName?: string;
  menuProps?: Omit<AriaMenuProps<object>, "children" | "className">;
}

export function DropdownMenuContent(_props: DropdownContentProps) {
  return null;
}
DropdownMenuContent.displayName = "DropdownMenu.Content";

function getContentProps(
  element: React.ReactNode,
): DropdownContentProps | null {
  if (!React.isValidElement(element)) return null;
  if (element.type !== DropdownMenuContent) return null;
  return element.props as DropdownContentProps;
}

function renderMenuPopover(
  {
    side,
    align,
    sideOffset,
    className,
    menuClassName,
    menuProps,
    children,
  }: DropdownContentProps,
  defaults: {
    side: OverlaySide;
    align: OverlayAlign;
    offset: number;
    crossOffset?: number;
  },
) {
  return (
    <Popover
      offset={sideOffset ?? defaults.offset}
      {...(defaults.crossOffset !== undefined
        ? { crossOffset: defaults.crossOffset }
        : {})}
      placement={toOverlayPlacement(
        side ?? defaults.side,
        align ?? defaults.align,
      )}
      className={cn(
        "flex min-w-[12rem] max-w-[calc(100vw-1.5rem)] flex-col overflow-hidden p-1",
        OVERLAY_SURFACE,
        MOTION_OVERLAY_RAC,
        className,
      )}
    >
      <AriaMenu
        {...(menuProps ?? {})}
        className={cn(
          "max-h-[min(60svh,_24rem)] min-h-0 overflow-y-auto overflow-x-hidden overscroll-contain p-0.5 outline-none",
          menuClassName,
        )}
      >
        {children}
      </AriaMenu>
    </Popover>
  );
}

function DropdownRoot({ children, ...props }: DropdownRootProps) {
  const [triggerProps, contentProps] = readSlots(
    children,
    DropdownMenuTrigger,
    DropdownMenuContent,
  );
  if (!triggerProps || !contentProps) return null;

  const asChildElement = triggerProps.asChild
    ? (React.Children.only(triggerProps.children) as React.ReactElement)
    : null;
  // Rinci and React Aria buttons already take the trigger's press handlers
  // from context. Wrapping them in Pressable as well ran two press handlers on
  // one element, and React Aria warned on every keyboard open.
  const consumesPress =
    asChildElement !== null &&
    (asChildElement.type === Button || asChildElement.type === AriaButton);

  const triggerNode = consumesPress ? (
    asChildElement
  ) : (
    <Pressable>
      {asChildElement ? (
        (asChildElement as React.ReactElement<
          React.DOMAttributes<HTMLElement>,
          string
        >)
      ) : (
        <button type="button">{triggerProps.children}</button>
      )}
    </Pressable>
  );

  return (
    <AriaMenuTrigger {...props}>
      {triggerNode}
      {renderMenuPopover(contentProps, {
        side: "bottom",
        align: "center",
        offset: 8,
      })}
    </AriaMenuTrigger>
  );
}

export interface DropdownMenuItemProps extends Omit<
  AriaMenuItemProps,
  "className" | "isDisabled"
> {
  inset?: boolean;
  destructive?: boolean;
  disabled?: boolean;
  isDisabled?: boolean;
  className?: string;
}

const DropdownMenuItem = React.forwardRef<
  HTMLDivElement,
  DropdownMenuItemProps
>(
  (
    {
      className,
      inset,
      destructive,
      children,
      textValue,
      disabled,
      isDisabled,
      ...props
    },
    ref,
  ) => {
    const resolvedTextValue =
      textValue ?? (typeof children === "string" ? children : null);

    return (
      <AriaMenuItem
        ref={ref}
        {...(resolvedTextValue !== null
          ? { textValue: resolvedTextValue }
          : {})}
        className={composeRenderProps(className, (nextClassName, renderProps) =>
          cn(
            MENU_ITEM,
            renderProps.isFocused && "bg-accent text-accent-foreground",
            inset && "pl-8",
            destructive && "text-destructive",
            nextClassName,
          ),
        )}
        {...((isDisabled ?? disabled) ? { isDisabled: true } : {})}
        {...props}
      >
        {composeRenderProps(children, (childContent, renderProps) => (
          <>
            {renderProps.selectionMode !== "none" && (
              <span className="flex w-4 items-center justify-center">
                {renderProps.isSelected ? (
                  <Check aria-hidden className="h-4 w-4" />
                ) : null}
              </span>
            )}
            <span className="flex min-w-0 flex-1 items-center gap-2 truncate">
              {childContent}
            </span>
            {renderProps.hasSubmenu ? (
              <ChevronRight aria-hidden className="absolute right-2 h-4 w-4" />
            ) : null}
          </>
        ))}
      </AriaMenuItem>
    );
  },
);
DropdownMenuItem.displayName = "DropdownMenu.Item";
inheritCollectionNode(DropdownMenuItem, AriaMenuItem);

/** An item with room on the left for its selection check. */
function createInsetItem(displayName: string) {
  const InsetItem = React.forwardRef<HTMLDivElement, DropdownMenuItemProps>(
    ({ className, ...props }, ref) => (
      <DropdownMenuItem
        ref={ref}
        className={cn("pl-8", className)}
        {...props}
      />
    ),
  );
  InsetItem.displayName = displayName;
  inheritCollectionNode(InsetItem, AriaMenuItem);
  return InsetItem;
}

const DropdownMenuCheckboxItem = createInsetItem("DropdownMenu.CheckboxItem");
const DropdownMenuRadioItem = createInsetItem("DropdownMenu.RadioItem");

export interface DropdownMenuLabelProps {
  className?: string;
  inset?: boolean;
  children?: React.ReactNode;
}

function DropdownMenuLabel({
  className,
  inset,
  children,
}: DropdownMenuLabelProps) {
  const textValue = typeof children === "string" ? children : undefined;

  return (
    <AriaMenuItem
      isDisabled
      {...(textValue !== undefined ? { textValue } : {})}
      className={cn(
        MENU_LABEL,
        "cursor-default uppercase tracking-wider",
        inset && "pl-8",
        className,
      )}
    >
      {children}
    </AriaMenuItem>
  );
}
inheritCollectionNode(DropdownMenuLabel, AriaMenuItem);

function DropdownMenuSeparator({ className, ...props }: SeparatorProps) {
  return <Separator {...props} className={cn(MENU_SEPARATOR, className)} />;
}
inheritCollectionNode(DropdownMenuSeparator, Separator);

export interface DropdownMenuSectionProps<
  T extends object,
> extends AriaMenuSectionProps<T> {
  title?: string;
  items?: Iterable<T>;
}

function DropdownMenuGroup<T extends object>({
  title,
  items,
  children,
  ...props
}: DropdownMenuSectionProps<T>) {
  return (
    <AriaMenuSection
      {...props}
      className="after:block after:h-1 after:content-['']"
    >
      {title ? (
        <Header className={cn(MENU_LABEL, "uppercase tracking-wider")}>
          {title}
        </Header>
      ) : null}
      <Collection {...(items !== undefined && { items })}>
        {children}
      </Collection>
    </AriaMenuSection>
  );
}
inheritCollectionNode(DropdownMenuGroup, AriaMenuSection);

function DropdownMenuSubTrigger(props: SubmenuTriggerProps) {
  const [trigger, menu] = React.Children.toArray(props.children) as [
    React.ReactElement,
    React.ReactElement,
  ];

  const contentProps = getContentProps(menu);

  if (!contentProps) {
    return <AriaSubmenuTrigger {...props}>{props.children}</AriaSubmenuTrigger>;
  }

  return (
    <AriaSubmenuTrigger {...props}>
      {trigger}
      {renderMenuPopover(contentProps, {
        side: "right",
        align: "start",
        offset: 6,
        crossOffset: -4,
      })}
    </AriaSubmenuTrigger>
  );
}

function DropdownMenuShortcut({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn("ml-auto text-xs tracking-widest opacity-50", className)}
      {...props}
    />
  );
}

const Passthrough = ({ children }: { children?: React.ReactNode }) => (
  <>{children}</>
);

const DropdownMenu = Object.assign(DropdownRoot, {
  Trigger: DropdownMenuTrigger,
  Portal: Passthrough,
  Sub: Passthrough,
  RadioGroup: Passthrough,
  Group: DropdownMenuGroup,
  Content: DropdownMenuContent,
  SubTrigger: DropdownMenuSubTrigger,
  SubContent: DropdownMenuContent,
  Item: DropdownMenuItem,
  CheckboxItem: DropdownMenuCheckboxItem,
  RadioItem: DropdownMenuRadioItem,
  Label: DropdownMenuLabel,
  Separator: DropdownMenuSeparator,
  Shortcut: DropdownMenuShortcut,
});

export { DropdownMenu };
