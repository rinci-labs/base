import { cn } from "@rinci/utils";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { flushSync } from "react-dom";
import { MOTION_INTERACTIVE } from "./_motion.js";
import { DISABLED_DATA, FOCUS_RING } from "./_styles.js";
import { DropdownMenu } from "./dropdown-menu.js";

const menubarVariants = cva("flex flex-wrap items-center gap-0.5", {
  variants: {
    variant: {
      plain: "",
      bordered: "rounded-lg border border-border bg-card p-1 shadow-xs",
    },
  },
  defaultVariants: { variant: "bordered" },
});

const menubarTriggerClasses = cn(
  "inline-flex h-8 cursor-pointer select-none items-center gap-1.5 rounded-md px-3",
  "text-sm font-medium text-foreground outline-none",
  MOTION_INTERACTIVE,
  FOCUS_RING,
  DISABLED_DATA,
  "hover:bg-accent hover:text-accent-foreground",
  "data-[popup-open]:bg-accent data-[popup-open]:text-accent-foreground",
  "[&_svg]:size-4 [&_svg]:shrink-0",
);

const TRIGGER_SELECTOR = "[data-menubar-trigger]";

interface OpenMenu {
  id: string;
  /** Set when the arrow keys moved here from another open menu. */
  focusFirst: boolean;
}

const OpenMenuCtx = React.createContext<
  | [OpenMenu | null, React.Dispatch<React.SetStateAction<OpenMenu | null>>]
  | null
>(null);

export interface MenubarProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof menubarVariants> {}

const MenubarRoot = React.forwardRef<HTMLDivElement, MenubarProps>(
  ({ className, variant, onKeyDown, ...props }, ref) => {
    const rootRef = React.useRef<HTMLDivElement | null>(null);
    const openMenuState = React.useState<OpenMenu | null>(null);
    const [openMenu, setOpenMenu] = openMenuState;

    /**
     * Left/Right arrows walk between top-level menus, as ARIA expects. Keys
     * from an open menu arrive here through its portal; a submenu keeps the
     * ones it uses.
     */
    const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
      onKeyDown?.(event);
      if (event.defaultPrevented) return;
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;

      const root = rootRef.current;
      if (!root) return;

      // Disabled menus cannot take focus; leaving them in the ring made the
      // arrows stop dead at a disabled neighbour instead of skipping it.
      const triggers = Array.from(
        root.querySelectorAll<HTMLElement>(TRIGGER_SELECTOR),
      ).filter((trigger) => !trigger.hasAttribute("disabled"));
      const index = triggers.findIndex((trigger) =>
        openMenu
          ? trigger.dataset.menubarTrigger === openMenu.id
          : trigger === document.activeElement,
      );
      if (index === -1) return;

      event.preventDefault();
      const delta = event.key === "ArrowRight" ? 1 : -1;
      const next =
        triggers[(index + delta + triggers.length) % triggers.length];
      if (!next || next === triggers[index]) return;
      if (!openMenu) {
        next.focus();
        return;
      }
      // An open menu holds focus and makes the bar inert, so close it before
      // focusing the trigger that the next menu returns focus to.
      flushSync(() => setOpenMenu(null));
      next.focus();
      setOpenMenu({ id: next.dataset.menubarTrigger ?? "", focusFirst: true });
    };

    return (
      <OpenMenuCtx.Provider value={openMenuState}>
        <div
          ref={(node) => {
            rootRef.current = node;
            if (typeof ref === "function") {
              ref(node);
              return;
            }
            if (ref) ref.current = node;
          }}
          role="menubar"
          className={cn(menubarVariants({ variant }), className)}
          onKeyDown={handleKeyDown}
          {...props}
        />
      </OpenMenuCtx.Provider>
    );
  },
);
MenubarRoot.displayName = "Menubar";

export interface MenubarMenuProps {
  /** Top-level menu label. */
  label: React.ReactNode;
  /** Menu contents, use `Menubar.Item`, `.Label`, `.Separator`, `.Sub`. */
  children?: React.ReactNode;
  disabled?: boolean;
  className?: string;
}

/** One top-level menu. Wraps DropdownMenu so item styling stays shared. */
function MenubarMenu({
  label,
  children,
  disabled = false,
  className,
}: MenubarMenuProps) {
  const id = React.useId();
  const ownState = React.useState<OpenMenu | null>(null);
  const [openMenu, setOpenMenu] = React.useContext(OpenMenuCtx) ?? ownState;
  const isOpen = openMenu?.id === id;

  return (
    // The native `disabled` alone did not stop React Aria's press handling,
    // so a pointer press still opened a disabled menu.
    <DropdownMenu
      isDisabled={disabled}
      isOpen={isOpen}
      onOpenChange={(next) =>
        setOpenMenu((current) => {
          if (next) return { id, focusFirst: false };
          return current?.id === id ? null : current;
        })
      }
    >
      <DropdownMenu.Trigger asChild>
        <button
          type="button"
          role="menuitem"
          data-menubar-trigger={id}
          data-popup-open={isOpen ? "true" : undefined}
          disabled={disabled}
          aria-disabled={disabled || undefined}
          className={cn(menubarTriggerClasses, className)}
        >
          {label}
        </button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Content
        align="start"
        sideOffset={6}
        className="min-w-48"
        {...(isOpen && openMenu?.focusFirst
          ? { menuProps: { autoFocus: "first" as const } }
          : {})}
      >
        {children}
      </DropdownMenu.Content>
    </DropdownMenu>
  );
}
MenubarMenu.displayName = "Menubar.Menu";

const Menubar = Object.assign(MenubarRoot, {
  Menu: MenubarMenu,
  Item: DropdownMenu.Item,
  CheckboxItem: DropdownMenu.CheckboxItem,
  RadioItem: DropdownMenu.RadioItem,
  RadioGroup: DropdownMenu.RadioGroup,
  Label: DropdownMenu.Label,
  Separator: DropdownMenu.Separator,
  Shortcut: DropdownMenu.Shortcut,
  Sub: DropdownMenu.Sub,
  SubTrigger: DropdownMenu.SubTrigger,
  SubContent: DropdownMenu.SubContent,
});

export { Menubar, menubarVariants };
