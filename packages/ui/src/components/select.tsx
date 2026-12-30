import { cn } from "@rinci/utils";
import { Command as CommandPrimitive } from "cmdk";
import { Check, ChevronDown, Search } from "lucide-react";
import * as React from "react";
import { createPortal } from "react-dom";
import { TOP_LAYER, tabbableAfter } from "./_layers.js";
import { MOTION_INTERACTIVE, MOTION_OVERLAY_STATE } from "./_motion.js";
import { useExitPresence } from "./_presence.js";
import { mergeRefs } from "./_refs.js";
import {
  DISABLED_DATA,
  FIELD_TEXT_IOS,
  FOCUS_RING,
  FOCUS_RING_INVALID,
  MENU_LABEL,
  MENU_SEPARATOR,
  OVERLAY_SURFACE,
  fieldErrorClass,
  inputVariants,
} from "./_styles.js";

const selectTriggerClasses = /* @__PURE__ */ cn(
  inputVariants({ size: "default" }),
  "flex min-w-40 w-full cursor-pointer items-center justify-between gap-2 pl-3 pr-2.5 text-left",
  FOCUS_RING,
  DISABLED_DATA,
  "hover:bg-muted/40",
  "data-[popup-open]:bg-muted/40",
);

const selectTriggerErrorClasses = /* @__PURE__ */ cn(
  fieldErrorClass(true),
  FOCUS_RING_INVALID,
);

const selectPopupClasses = /* @__PURE__ */ cn(
  OVERLAY_SURFACE,
  "origin-top shadow-md",
  MOTION_OVERLAY_STATE,
);

const selectScrollClasses =
  "overflow-y-auto overflow-x-hidden overscroll-contain scroll-fade scroll-fade-6 py-1";

const selectTextClasses = "min-w-0 flex-1 truncate text-left";

const ENABLED_OPTION = 'button[role="option"]:not(:disabled)';

const selectItemClasses = /* @__PURE__ */ cn(
  "relative flex w-full appearance-none cursor-pointer select-none items-center justify-between gap-2 rounded-sm border-0 bg-transparent px-2 py-1.5 text-sm text-foreground outline-none",
  MOTION_INTERACTIVE,
  DISABLED_DATA,
  "hover:bg-muted/50 focus:bg-transparent focus:outline-none focus-visible:outline-none",
  "disabled:hover:bg-transparent",
);

const VIEWPORT_PADDING = 12;
const POPUP_OFFSET = 6;

/**
 * Fixed placement on the trigger: below it unless there is more room above, at
 * least 180px wide and inside the viewport. `space` is the height available.
 */
function anchorToTrigger(trigger: HTMLElement, minSpaceBelow: number) {
  const rect = trigger.getBoundingClientRect();
  const width = Math.min(
    Math.max(rect.width, 180),
    window.innerWidth - VIEWPORT_PADDING * 2,
  );
  const left = Math.min(
    Math.max(VIEWPORT_PADDING, rect.left),
    window.innerWidth - VIEWPORT_PADDING - width,
  );
  const spaceBelow = window.innerHeight - rect.bottom - VIEWPORT_PADDING;
  const spaceAbove = rect.top - VIEWPORT_PADDING;
  const openBelow = spaceBelow >= minSpaceBelow || spaceBelow >= spaceAbove;
  return {
    // Above the trigger it is pinned by `bottom`, so a short list still sits on it.
    style: openBelow
      ? { top: rect.bottom + POPUP_OFFSET, left, width }
      : { bottom: window.innerHeight - rect.top + POPUP_OFFSET, left, width },
    openBelow,
    space: (openBelow ? spaceBelow : spaceAbove) - POPUP_OFFSET,
  };
}

/**
 * While a popup is open: follows the trigger on scroll and resize, closes on a
 * press outside, and takes Escape in the capture phase so an enclosing dialog
 * never sees it. Returns the cleanup.
 */
function watchPopup(
  reposition: () => void,
  isInside: (target: Node) => boolean,
  pressEvent: "mousedown" | "pointerdown",
  close: (restoreFocus: boolean) => void,
): () => void {
  const onPress = (event: Event) => {
    if (!isInside(event.target as Node)) close(false);
  };
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "Escape" || event.isComposing) return;
    event.preventDefault();
    event.stopPropagation();
    close(true);
  };
  window.addEventListener("resize", reposition);
  window.addEventListener("scroll", reposition, true);
  window.addEventListener(pressEvent, onPress);
  window.addEventListener("keydown", onKeyDown, true);
  return () => {
    window.removeEventListener("resize", reposition);
    window.removeEventListener("scroll", reposition, true);
    window.removeEventListener(pressEvent, onPress);
    window.removeEventListener("keydown", onKeyDown, true);
  };
}

/** Tab from a portalled popup continues from its trigger. */
function tabOutOfPopup(
  event: React.KeyboardEvent,
  trigger: HTMLElement | null,
  popup: HTMLElement | null,
) {
  event.preventDefault();
  // An enclosing dialog would wrap the same key press from the new focus.
  event.stopPropagation();
  if (!trigger) return;
  const next = event.shiftKey
    ? undefined
    : tabbableAfter(
        trigger,
        popup,
        trigger.closest('[role="dialog"]') ?? document.body,
      );
  (next ?? trigger).focus();
}

function SelectCheck({ selected }: { selected: boolean }) {
  return (
    <Check
      className={cn(
        "size-4 shrink-0 text-foreground",
        selected ? "opacity-100" : "opacity-0",
      )}
      aria-hidden="true"
    />
  );
}

interface SelectContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
  isDisabled: boolean;
  value: string | undefined;
  onValueChange: ((value: string) => void) | undefined;
  items: Map<string, string>;
  registerItem: (value: string, label: string) => void;
  highlightedValue: string | undefined;
  setHighlightedValue: (value: string | undefined) => void;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
  contentId: string;
}

function extractItemLabel(children: React.ReactNode): string {
  if (children == null || typeof children === "boolean") return "";
  if (typeof children === "string" || typeof children === "number") {
    return String(children).trim();
  }
  if (Array.isArray(children)) {
    return children.map(extractItemLabel).join("").trim();
  }
  if (React.isValidElement<{ children?: React.ReactNode }>(children)) {
    return extractItemLabel(children.props.children);
  }
  return "";
}

const SelectCtx = React.createContext<SelectContextValue | null>(null);

function useSelectCtx() {
  const ctx = React.useContext(SelectCtx);
  if (!ctx) throw new Error("Select parts must be used within Select");
  return ctx;
}

type SelectRootProps = {
  value?: string | undefined;
  defaultValue?: string | undefined;
  onValueChange?: (value: string) => void;
  isDisabled?: boolean;
  /** Alias of `isDisabled`. */
  disabled?: boolean;
  children?: React.ReactNode;
};

function SelectRoot({
  value,
  defaultValue,
  onValueChange,
  isDisabled: isDisabledProp,
  disabled,
  children,
}: SelectRootProps) {
  const isDisabled = isDisabledProp ?? disabled ?? false;
  const [internalValue, setInternalValue] = React.useState(defaultValue);
  const [previousValue, setPreviousValue] = React.useState(value);
  // Follows the prop, so a reset to `undefined` clears the last choice.
  if (value !== previousValue) {
    setPreviousValue(value);
    setInternalValue(value);
  }
  const [open, setOpen] = React.useState(false);
  const [items, setItems] = React.useState(() => new Map<string, string>());
  const [highlightedValue, setHighlightedValue] = React.useState<
    string | undefined
  >();
  const triggerRef = React.useRef<HTMLButtonElement | null>(null);
  const contentId = React.useId();
  const currentValue = value ?? internalValue;

  const registerItem = React.useCallback((itemValue: string, label: string) => {
    setItems((prev) => {
      if (prev.get(itemValue) === label) return prev;
      const next = new Map(prev);
      next.set(itemValue, label);
      return next;
    });
  }, []);

  const handleChange = React.useCallback(
    (next: string) => {
      if (value === undefined) setInternalValue(next);
      onValueChange?.(next);
    },
    [value, onValueChange],
  );

  const ctx = React.useMemo(
    () => ({
      open,
      setOpen,
      isDisabled,
      value: currentValue,
      onValueChange: handleChange,
      items,
      registerItem,
      highlightedValue,
      setHighlightedValue,
      triggerRef,
      contentId,
    }),
    [
      open,
      isDisabled,
      currentValue,
      handleChange,
      items,
      registerItem,
      highlightedValue,
      contentId,
    ],
  );

  return <SelectCtx.Provider value={ctx}>{children}</SelectCtx.Provider>;
}

const SelectValue = React.forwardRef<
  HTMLSpanElement,
  { placeholder?: string; className?: string }
>(({ placeholder = "Select...", className }, ref) => {
  const { value, items } = useSelectCtx();
  const label = value ? (items.get(value) ?? value) : placeholder;
  const isPlaceholder = !value;
  return (
    <span
      ref={ref}
      className={cn(
        selectTextClasses,
        isPlaceholder && "text-muted-foreground",
        className,
      )}
    >
      {label}
    </span>
  );
});
SelectValue.displayName = "Select.Value";

const SelectIndicator = React.forwardRef<
  HTMLSpanElement,
  { className?: string; open?: boolean; children?: React.ReactNode }
>(({ className, open, children }, ref) => (
  <span
    ref={ref}
    className={cn(
      "pointer-events-none flex shrink-0 items-center justify-center",
      className,
    )}
  >
    {children ?? (
      <ChevronDown
        className={cn(
          "h-4 w-4 opacity-50",
          MOTION_INTERACTIVE,
          open && "rotate-180",
        )}
      />
    )}
  </span>
));
SelectIndicator.displayName = "Select.Indicator";

const SelectTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement> & { error?: boolean }
>(({ className, children, error, onClick, ...props }, ref) => {
  const { open, setOpen, triggerRef, isDisabled, contentId } = useSelectCtx();
  const mergedRef = React.useMemo(
    () => mergeRefs(ref, triggerRef),
    [ref, triggerRef],
  );
  return (
    <button
      ref={mergedRef}
      type="button"
      className={cn(
        selectTriggerClasses,
        error && selectTriggerErrorClasses,
        className,
      )}
      data-popup-open={open ? "true" : undefined}
      onClick={(e) => {
        onClick?.(e);
        if (isDisabled) return;
        if (!e.defaultPrevented) setOpen(!open);
      }}
      aria-controls={open ? contentId : undefined}
      aria-expanded={open}
      aria-haspopup="listbox"
      aria-invalid={error || undefined}
      disabled={isDisabled}
      {...props}
    >
      {children}
      <SelectIndicator open={open} />
    </button>
  );
});
SelectTrigger.displayName = "Select.Trigger";

const SelectItem = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement> & { value: string }
>(
  (
    {
      className,
      children,
      value,
      disabled,
      onClick,
      onFocus,
      onMouseEnter,
      ...props
    },
    ref,
  ) => {
    const {
      value: selectedValue,
      onValueChange,
      setOpen,
      registerItem,
      isDisabled,
      highlightedValue,
      setHighlightedValue,
      triggerRef,
    } = useSelectCtx();
    const text = extractItemLabel(children);
    React.useLayoutEffect(() => {
      registerItem(value, text || value);
    }, [registerItem, text, value]);

    const selected = selectedValue === value;
    const highlighted = highlightedValue === value && !selected;
    return (
      <button
        ref={ref}
        type="button"
        role="option"
        aria-selected={selected}
        className={cn(
          selectItemClasses,
          highlighted && "bg-muted/50 hover:bg-muted/50",
          selected &&
            "bg-transparent hover:bg-transparent focus:bg-transparent",
          className,
        )}
        onMouseEnter={(event) => {
          onMouseEnter?.(event);
          setHighlightedValue(value);
        }}
        onFocus={(event) => {
          onFocus?.(event);
          setHighlightedValue(value);
        }}
        onClick={(event) => {
          onClick?.(event);
          if (event.defaultPrevented || isDisabled || disabled) return;
          onValueChange?.(value);
          setOpen(false);
          triggerRef.current?.focus();
        }}
        disabled={isDisabled || disabled}
        data-value={value}
        {...props}
      >
        <span className={selectTextClasses}>{children}</span>
        <SelectCheck selected={selected} />
      </button>
    );
  },
);
SelectItem.displayName = "Select.Item";

const SelectContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, children, style, ...props }, ref) => {
  const {
    open,
    setOpen,
    triggerRef,
    contentId,
    value: selectedValue,
    onValueChange,
    highlightedValue,
    setHighlightedValue,
    isDisabled,
  } = useSelectCtx();
  const contentRef = React.useRef<HTMLDivElement | null>(null);
  const mergedRef = React.useMemo(() => mergeRefs(ref, contentRef), [ref]);
  const isPresent = useExitPresence(contentRef, open);
  const listRef = React.useRef<HTMLDivElement | null>(null);
  const [position, setPosition] = React.useState<{
    style: React.CSSProperties;
    openBelow: boolean;
    maxHeight: number;
  } | null>(null);

  React.useEffect(() => {
    if (!open) return;
    const updatePosition = () => {
      const trigger = triggerRef.current;
      if (!trigger) return;
      const { style, openBelow, space } = anchorToTrigger(trigger, 160);
      setPosition({
        style,
        openBelow,
        maxHeight: Math.min(280, Math.max(120, space)),
      });
    };
    updatePosition();
    return watchPopup(
      updatePosition,
      (target) =>
        contentRef.current?.contains(target) === true ||
        triggerRef.current?.contains(target) === true,
      "mousedown",
      (restoreFocus) => {
        setOpen(false);
        if (restoreFocus) triggerRef.current?.focus();
      },
    );
  }, [open, setOpen, triggerRef]);

  const handleListKeyDown = React.useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      if (event.key === "Tab") {
        setOpen(false);
        tabOutOfPopup(event, triggerRef.current, contentRef.current);
        return;
      }
      if (!listRef.current || isDisabled) return;

      const options = Array.from(
        listRef.current.querySelectorAll<HTMLButtonElement>(ENABLED_OPTION),
      );
      if (options.length === 0) return;

      const values = options.map((option) => option.dataset.value ?? "");

      let index =
        highlightedValue === undefined ? -1 : values.indexOf(highlightedValue);
      if (index < 0) index = 0;

      const moveTo = (nextIndex: number) => {
        const clamped = Math.max(0, Math.min(nextIndex, values.length - 1));
        const nextValue = values[clamped];
        if (nextValue === undefined) return;
        setHighlightedValue(nextValue);
        // Move real focus so screen readers announce the active option.
        options[clamped]?.focus({ preventScroll: true });
        options[clamped]?.scrollIntoView({ block: "nearest" });
      };

      switch (event.key) {
        case "ArrowDown":
          event.preventDefault();
          moveTo(index + 1);
          break;
        case "ArrowUp":
          event.preventDefault();
          moveTo(index - 1);
          break;
        case "Home":
          event.preventDefault();
          moveTo(0);
          break;
        case "End":
          event.preventDefault();
          moveTo(values.length - 1);
          break;
        case "Enter":
        case " ":
          event.preventDefault();
          if (highlightedValue !== undefined) {
            onValueChange?.(highlightedValue);
            setOpen(false);
            triggerRef.current?.focus();
          }
          break;
        default:
          break;
      }
    },
    [
      highlightedValue,
      isDisabled,
      onValueChange,
      setHighlightedValue,
      setOpen,
      triggerRef,
    ],
  );

  // Focus the selected option, or the first enabled one, so the active option
  // is announced and arrow keys start from it.
  React.useEffect(() => {
    if (!open) return;
    const list = listRef.current;
    if (!list) return;
    const enabled = Array.from(
      list.querySelectorAll<HTMLButtonElement>(ENABLED_OPTION),
    );
    const target =
      enabled.find((option) => option.dataset.value === selectedValue) ??
      enabled[0];
    (target ?? list).focus({ preventScroll: true });
  }, [open, selectedValue]);

  // Items register their labels on mount, so keep them mounted (hidden) while
  // closed; otherwise Select.Value shows the raw value until the first open.
  if (!isPresent)
    return (
      <div hidden data-select-registry="">
        {children}
      </div>
    );
  return createPortal(
    <div
      id={contentId}
      ref={mergedRef}
      role="listbox"
      {...TOP_LAYER}
      className={cn(
        "fixed z-50 p-1",
        selectPopupClasses,
        !position?.openBelow && "origin-bottom",
        className,
      )}
      data-state={open ? "open" : "closed"}
      inert={!open}
      style={
        position
          ? {
              ...position.style,
              minWidth: position.style.width,
              maxWidth: position.style.width,
              ...style,
            }
          : style
      }
      {...props}
    >
      <div
        ref={listRef}
        data-select-list=""
        tabIndex={-1}
        className={selectScrollClasses}
        style={position ? { maxHeight: position.maxHeight } : undefined}
        onKeyDown={handleListKeyDown}
      >
        {children}
      </div>
    </div>,
    document.body,
  );
});
SelectContent.displayName = "Select.Content";

const SelectLabel = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      MENU_LABEL,
      "px-2 pb-1 pt-1.5 text-[11px] uppercase tracking-wider",
      className,
    )}
    {...props}
  />
));
SelectLabel.displayName = "Select.Label";

const SelectDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-sm text-muted-foreground", className)}
    {...props}
  />
));
SelectDescription.displayName = "Select.Description";

const SelectSeparator = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn(MENU_SEPARATOR, className)} {...props} />
));
SelectSeparator.displayName = "Select.Separator";

const SelectGroup = React.forwardRef<
  HTMLDivElement,
  { children?: React.ReactNode }
>(({ children }, ref) => <div ref={ref}>{children}</div>);
SelectGroup.displayName = "Select.Group";

export interface SelectSearchableOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectSearchableProps {
  options: SelectSearchableOption[];
  value?: string | undefined;
  onChange?: (value: string) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  empty?: React.ReactNode;
  disabled?: boolean;
  error?: boolean;
  className?: string;
  /** Id for the trigger, so a `<label htmlFor>` can name it. */
  id?: string;
  /** Accessible name for the trigger. A combobox does not take its name from its text. */
  "aria-label"?: string;
  "aria-labelledby"?: string;
  "aria-describedby"?: string;
}

const SelectSearchable = React.forwardRef<
  HTMLDivElement,
  SelectSearchableProps
>(function SelectSearchable(
  {
    options,
    value,
    onChange,
    placeholder = "Select…",
    searchPlaceholder = "Search…",
    empty = "No results.",
    disabled,
    error,
    className,
    id,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledby,
    "aria-describedby": ariaDescribedby,
  },
  ref,
) {
  const [open, setOpen] = React.useState(false);
  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const inputRef = React.useRef<HTMLInputElement | null>(null);
  const triggerRef = React.useRef<HTMLButtonElement | null>(null);
  const popupRef = React.useRef<HTMLDivElement | null>(null);
  const mergedRef = React.useMemo(() => mergeRefs(ref, rootRef), [ref]);
  const isPresent = useExitPresence(popupRef, open);
  const listboxId = React.useId();
  const selected = options.find((o) => o.value === value);
  const [position, setPosition] = React.useState<{
    style: React.CSSProperties;
    listMaxHeight: number;
  } | null>(null);

  const handleSelect = (val: string) => {
    onChange?.(val === value ? "" : val);
    setOpen(false);
    triggerRef.current?.focus();
  };

  // The popup is portalled and fixed, so a clipping ancestor (a card with
  // overflow hidden, a scroll area) cannot cut it off.
  React.useEffect(() => {
    if (!open) return;
    const updatePosition = () => {
      const trigger = triggerRef.current;
      if (!trigger) return;
      const { style, space } = anchorToTrigger(trigger, 200);
      // 44px leaves room for the search box.
      setPosition({
        style,
        listMaxHeight: Math.min(224, Math.max(96, space - 44)),
      });
    };
    updatePosition();
    return watchPopup(
      updatePosition,
      (target) =>
        rootRef.current?.contains(target) === true ||
        popupRef.current?.contains(target) === true,
      "pointerdown",
      (restoreFocus) => {
        setOpen(false);
        if (restoreFocus) triggerRef.current?.focus();
      },
    );
  }, [open]);

  // Not `position` itself: it changes on every scroll, which would pull focus
  // back to the search box.
  const isPositioned = position !== null;
  React.useEffect(() => {
    if (open && isPositioned) {
      inputRef.current?.focus({ preventScroll: true });
    }
  }, [open, isPositioned]);

  return (
    <div ref={mergedRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        role="combobox"
        id={id}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledby}
        aria-describedby={ariaDescribedby}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={open ? listboxId : undefined}
        aria-invalid={error || undefined}
        disabled={disabled}
        className={cn(
          selectTriggerClasses,
          error && selectTriggerErrorClasses,
          className,
        )}
        onClick={() => setOpen((v) => !v)}
      >
        <span
          className={cn(
            selectTextClasses,
            !selected && "text-muted-foreground",
          )}
        >
          {selected?.label ?? placeholder}
        </span>
        <ChevronDown
          className={cn(
            "size-4 shrink-0 opacity-50",
            MOTION_INTERACTIVE,
            open && "rotate-180",
          )}
        />
      </button>

      {isPresent && position
        ? createPortal(
            <div
              ref={popupRef}
              // cmdk assigns its own id to the list, so the trigger's
              // aria-controls points at the popup that contains it.
              id={listboxId}
              {...TOP_LAYER}
              data-state={open ? "open" : "closed"}
              inert={!open}
              onKeyDown={(event) => {
                if (event.key !== "Tab") return;
                setOpen(false);
                tabOutOfPopup(event, triggerRef.current, popupRef.current);
              }}
              className={cn(
                selectPopupClasses,
                "fixed z-50 overflow-hidden p-0",
              )}
              style={position.style}
            >
              <CommandPrimitive
                className="flex flex-col"
                aria-label={placeholder}
                // cmdk points the input's aria-labelledby at a hidden label
                // filled from this prop; left empty, the input has no name.
                label={searchPlaceholder}
              >
                <div
                  className="flex items-center gap-2 border-b px-3"
                  cmdk-input-wrapper=""
                >
                  <Search
                    className="h-4 w-4 shrink-0 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <CommandPrimitive.Input
                    ref={inputRef}
                    enterKeyHint="search"
                    autoCapitalize="off"
                    autoCorrect="off"
                    spellCheck={false}
                    placeholder={searchPlaceholder}
                    aria-label={searchPlaceholder}
                    className={cn(
                      "flex h-9 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground",
                      FIELD_TEXT_IOS,
                    )}
                  />
                </div>

                <CommandPrimitive.List
                  className={cn(selectScrollClasses, "themed-scroll p-1")}
                  style={{ maxHeight: position.listMaxHeight }}
                  label="Options"
                >
                  <CommandPrimitive.Empty className="py-4 text-center text-sm text-muted-foreground">
                    {empty}
                  </CommandPrimitive.Empty>

                  {options.map((opt) => {
                    const isSelected = value === opt.value;
                    return (
                      <CommandPrimitive.Item
                        key={opt.value}
                        value={opt.value}
                        // cmdk filters on `value`; match the visible label too.
                        keywords={[opt.label]}
                        {...(opt.disabled !== undefined && {
                          disabled: opt.disabled,
                        })}
                        onSelect={handleSelect}
                        role="option"
                        // cmdk uses aria-selected for the highlighted option.
                        aria-checked={isSelected || undefined}
                        className={cn(
                          selectItemClasses,
                          "data-[selected=true]:bg-muted/50 data-[selected=true]:text-foreground",
                          isSelected &&
                            "data-[selected=true]:bg-transparent data-[selected=true]:hover:bg-transparent",
                        )}
                      >
                        <span className="min-w-0 flex-1 truncate">
                          {opt.label}
                        </span>
                        <SelectCheck selected={isSelected} />
                      </CommandPrimitive.Item>
                    );
                  })}
                </CommandPrimitive.List>
              </CommandPrimitive>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
});
SelectSearchable.displayName = "Select.Searchable";

const Select = Object.assign(SelectRoot, {
  Group: SelectGroup,
  Value: SelectValue,
  Trigger: SelectTrigger,
  Indicator: SelectIndicator,
  Content: SelectContent,
  Label: SelectLabel,
  Description: SelectDescription,
  Item: SelectItem,
  Separator: SelectSeparator,
  Searchable: SelectSearchable,
});

export type {
  SelectSearchableOption as ComboboxOption,
  SelectSearchableProps as ComboboxProps,
};
export { Select };
