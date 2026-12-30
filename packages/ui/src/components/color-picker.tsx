import { cn } from "@rinci/utils";
import * as React from "react";
import {
  type Color,
  ColorArea as AriaColorArea,
  ColorField as AriaColorField,
  ColorPicker as AriaColorPicker,
  ColorSlider as AriaColorSlider,
  ColorSwatch as AriaColorSwatch,
  ColorSwatchPicker as AriaColorSwatchPicker,
  ColorSwatchPickerItem as AriaColorSwatchPickerItem,
  ColorThumb,
  composeRenderProps,
  Input,
  Label,
  parseColor,
  SliderTrack,
} from "react-aria-components";
import { browserFieldProps, type FieldBrowserProps } from "./_field.js";
import { MOTION_INTERACTIVE } from "./_motion.js";
import {
  CONTROL_LABEL,
  DISABLED_DATA,
  FIELD_GROUP,
  FIELD_SIZE,
  type FieldSize,
  FOCUS_RING,
  FOCUS_RING_WITHIN_INVALID,
  fieldErrorClass,
} from "./_styles.js";
import { Popover } from "./popover.js";

/** Checkerboard behind translucent colours, so alpha reads correctly. */
const ALPHA_CHECKERBOARD =
  "[background-image:repeating-conic-gradient(hsl(var(--muted-foreground)/0.25)_0%_25%,transparent_0%_50%)] [background-size:8px_8px]";

/** The colour as an image layer: a background colour is painted below images. */
const SWATCH_BACKGROUND =
  "[background-image:linear-gradient(var(--swatch-color),var(--swatch-color)),repeating-conic-gradient(hsl(var(--muted-foreground)/0.25)_0%_25%,transparent_0%_50%)] [background-size:auto,8px_8px]";

const thumbClasses = cn(
  "size-4 rounded-full border-2 border-background shadow-md ring-1 ring-border",
  MOTION_INTERACTIVE,
  FOCUS_RING,
  DISABLED_DATA,
  "data-[dragging]:scale-110",
);

export interface ColorPickerProps extends Omit<
  React.ComponentPropsWithoutRef<typeof AriaColorPicker>,
  "children"
> {
  className?: string;
  children?: React.ReactNode;
}

function ColorPickerRoot({ className, children, ...props }: ColorPickerProps) {
  return (
    <AriaColorPicker {...props}>
      <div className={cn("flex w-full flex-col gap-3", className)}>
        {children}
      </div>
    </AriaColorPicker>
  );
}
ColorPickerRoot.displayName = "ColorPicker";

/** Two-dimensional saturation/brightness surface. */
const ColorPickerArea = React.forwardRef<
  HTMLDivElement,
  Omit<React.ComponentPropsWithoutRef<typeof AriaColorArea>, "className"> & {
    className?: string;
  }
>(({ className, ...props }, ref) => (
  <AriaColorArea
    ref={ref}
    className={cn(
      "h-40 w-full rounded-lg border border-border",
      DISABLED_DATA,
      className,
    )}
    {...props}
  >
    <ColorThumb className={thumbClasses} />
  </AriaColorArea>
));
ColorPickerArea.displayName = "ColorPicker.Area";

export interface ColorPickerSliderProps extends Omit<
  React.ComponentPropsWithoutRef<typeof AriaColorSlider>,
  "className"
> {
  className?: string;
  /** Visible label for the channel. */
  label?: React.ReactNode;
}

const ColorPickerSlider = React.forwardRef<
  HTMLDivElement,
  ColorPickerSliderProps
>(({ className, label, channel, ...props }, ref) => (
  <AriaColorSlider
    ref={ref}
    channel={channel}
    className={cn("flex w-full flex-col gap-1.5", className)}
    {...props}
  >
    {label && <Label className={CONTROL_LABEL}>{label}</Label>}
    {/* On its own element: React Aria's inline background on the track would
        replace the checkerboard. */}
    <div
      className={cn("rounded-full", channel === "alpha" && ALPHA_CHECKERBOARD)}
    >
      <SliderTrack className="h-3 w-full rounded-full border border-border">
        <ColorThumb className={cn(thumbClasses, "top-1/2")} />
      </SliderTrack>
    </div>
  </AriaColorSlider>
));
ColorPickerSlider.displayName = "ColorPicker.Slider";

export interface ColorPickerFieldProps extends Omit<
  React.ComponentPropsWithoutRef<typeof AriaColorField>,
  "className"
> {
  className?: string;
  label?: React.ReactNode;
  size?: FieldSize;
}

/** Hex (or channel) text entry for the current colour. */
const ColorPickerField = React.forwardRef<
  HTMLDivElement,
  ColorPickerFieldProps
>(({ className, label, size = "default", ...props }, ref) => {
  const scale = FIELD_SIZE[size];

  return (
    <AriaColorField
      ref={ref}
      className={cn("flex w-full flex-col gap-1.5", className)}
      {...props}
    >
      {label && <Label className={CONTROL_LABEL}>{label}</Label>}
      <Input
        className={cn(
          FIELD_GROUP,
          scale.height,
          scale.padding,
          scale.text,
          "font-mono uppercase outline-none",
        )}
      />
    </AriaColorField>
  );
});
ColorPickerField.displayName = "ColorPicker.Field";

/** Read-only colour chip. Useful as a trigger or a preview. */
const ColorPickerSwatch = React.forwardRef<
  HTMLDivElement,
  Omit<React.ComponentPropsWithoutRef<typeof AriaColorSwatch>, "className"> & {
    className?: string;
  }
>(({ className, style, ...props }, ref) => (
  <AriaColorSwatch
    ref={ref}
    className={cn(
      "size-7 shrink-0 rounded-md border border-border",
      SWATCH_BACKGROUND,
      className,
    )}
    {...props}
    style={composeRenderProps(
      style,
      (nextStyle, { color }) =>
        // CSSProperties has no custom properties.
        ({
          backgroundColor: "transparent",
          "--swatch-color": color.toString("css"),
          ...nextStyle,
        }) as React.CSSProperties,
    )}
  />
));
ColorPickerSwatch.displayName = "ColorPicker.Swatch";

const ColorPickerSwatches = React.forwardRef<
  HTMLDivElement,
  Omit<
    React.ComponentPropsWithoutRef<typeof AriaColorSwatchPicker>,
    "className"
  > & { className?: string }
>(({ className, ...props }, ref) => (
  <AriaColorSwatchPicker
    ref={ref}
    className={cn("flex flex-wrap gap-2", className)}
    {...props}
  />
));
ColorPickerSwatches.displayName = "ColorPicker.Swatches";

const ColorPickerSwatchItem = React.forwardRef<
  HTMLDivElement,
  Omit<
    React.ComponentPropsWithoutRef<typeof AriaColorSwatchPickerItem>,
    "className"
  > & { className?: string }
>(({ className, ...props }, ref) => (
  <AriaColorSwatchPickerItem
    ref={ref}
    className={cn(
      "size-7 shrink-0 cursor-pointer rounded-md border border-border",
      MOTION_INTERACTIVE,
      FOCUS_RING,
      DISABLED_DATA,
      "data-[hovered]:scale-105",
      "data-[selected]:ring-2 data-[selected]:ring-ring data-[selected]:ring-offset-2 ring-offset-background",
      className,
    )}
    {...props}
  >
    <AriaColorSwatch className="size-full rounded-md" />
  </AriaColorSwatchPickerItem>
));
ColorPickerSwatchItem.displayName = "ColorPicker.SwatchItem";

/** Output formats accepted by `format`, matching React Aria's `toString`. */
export type ColorFormat =
  | "hex"
  | "hexa"
  | "rgb"
  | "rgba"
  | "hsl"
  | "hsla"
  | "css";

/** The alpha-carrying equivalent of each format. */
const ALPHA_EQUIVALENT: Record<ColorFormat, ColorFormat> = {
  hex: "hexa",
  hexa: "hexa",
  rgb: "rgba",
  rgba: "rgba",
  hsl: "hsla",
  hsla: "hsla",
  css: "css",
};

/** Serialises in `format`, widened to its alpha form when translucent so alpha survives. */
function serialise(color: Color, format: ColorFormat, withAlpha: boolean) {
  return color.toString(
    withAlpha && color.getChannelValue("alpha") < 1
      ? ALPHA_EQUIVALENT[format]
      : format,
  );
}

const TRIGGER_SWATCH_SIZE: Record<FieldSize, string> = {
  sm: "size-5",
  default: "size-6",
  lg: "size-7",
};

/**
 * Rewrites modern space-separated colour notation into the comma form.
 *
 * `hsl(43 90% 44%)` and `rgb(59 130 246 / 0.5)` are valid CSS but React Aria's
 * `parseColor` only accepts the comma form.
 */
function normalizeCssColor(value: string): string {
  const match = /^(hsla?|rgba?)\(([^)]+)\)$/i.exec(value);
  if (!match?.[1] || !match[2] || match[2].includes(",")) return value;

  const parts = match[2].replace("/", " ").split(/\s+/).filter(Boolean);
  if (parts.length < 3) return value;

  return `${match[1]}(${parts.join(", ")})`;
}

function tryParse(value: string): Color | null {
  const trimmed = value.trim();
  if (!trimmed) return null;

  try {
    return parseColor(trimmed);
  } catch {
    // Fall through to the normalized form.
  }

  const normalized = normalizeCssColor(trimmed);
  if (normalized === trimmed) return null;

  try {
    return parseColor(normalized);
  } catch {
    return null;
  }
}

/**
 * Whether typed text is a finished colour that typing cannot extend. Short hex
 * (`#22c`) parses but is often the start of a longer one (`#22c55e`), so hex
 * counts only at 6 or 8 digits while typing; blur and Enter accept any length.
 */
function isCompleteWhileTyping(text: string): boolean {
  const hex = /^#?([0-9a-f]+)$/i.exec(text.trim());
  if (!hex?.[1]) return true;
  return hex[1].length === 6 || hex[1].length === 8;
}

export interface ColorPickerTriggerProps extends FieldBrowserProps {
  id?: string;
  /** Controlled value, in any CSS colour notation. */
  value?: string;
  /** Uncontrolled initial value. */
  defaultValue?: string;
  /** Emits the colour re-serialised in `format`. */
  onChange?: (value: string) => void;
  /** Notation used for both the text field and `onChange`. */
  format?: ColorFormat;
  size?: FieldSize;
  disabled?: boolean;
  error?: boolean;
  /**
   * Show the alpha slider. Below alpha 1 the value is serialised in the alpha
   * form of `format` (`hex` → `hexa`, `rgb` → `rgba`). `false` for opaque only.
   */
  showAlpha?: boolean;
  /** Preset colours offered above the picker. */
  swatches?: string[];
  placeholder?: string;
  className?: string;
  /** Accessible label for the trigger, when there is no visible label. */
  "aria-label"?: string;
}

/**
 * Colour field with an inline swatch that opens the picker in a popover.
 *
 * The text field stays editable, so a colour can be pasted or typed in any
 * notation; the picker and the text are two views of one value. Typed text
 * stays as typed until blur or Enter, so the field is never reformatted under
 * the cursor; a draft that does not parse is reverted rather than emitted.
 */
const ColorPickerTrigger = React.forwardRef<
  HTMLDivElement,
  ColorPickerTriggerProps
>(function ColorPickerTrigger(
  {
    id,
    value,
    defaultValue = "#000000",
    onChange,
    format = "hex",
    size = "default",
    disabled = false,
    error = false,
    showAlpha = true,
    swatches,
    name,
    placeholder = "#000000",
    className,
    "aria-label": ariaLabel,
    ...browserProps
  },
  ref,
) {
  // The text of a grey has no hue, so the last colour is kept as an object
  // and used for as long as `value` is still its text.
  const [last, setLast] = React.useState<{
    color: Color;
    text: string | undefined;
  }>(() => ({
    color: tryParse(value ?? defaultValue) ?? parseColor("#000000"),
    text: value,
  }));

  const color = React.useMemo(() => {
    if (value === undefined || value === last.text) return last.color;
    return tryParse(value) ?? last.color;
  }, [last, value]);

  const serialised = React.useMemo(
    () => serialise(color, format, showAlpha),
    [color, format, showAlpha],
  );

  // The typed text, shown as typed until blur or Enter; null when not editing.
  const [draft, setDraft] = React.useState<string | null>(null);
  const [open, setOpen] = React.useState(false);

  const emit = (next: Color) => {
    const text = serialise(next, format, showAlpha);
    setLast({ color: next, text });
    onChange?.(text);
  };

  /** Picker and swatch changes replace any typed text. */
  const commit = (next: Color) => {
    setDraft(null);
    emit(next);
  };

  const handleTextChange = (raw: string) => {
    setDraft(raw);
    const parsed = tryParse(raw);
    if (parsed && isCompleteWhileTyping(raw)) emit(parsed);
  };

  /** Accepts the typed text in any notation, or reverts it if it does not parse. */
  const finishTyping = () => {
    if (draft === null) return;
    const parsed = tryParse(draft);
    setDraft(null);
    if (parsed && parsed.toString("hexa") !== color.toString("hexa")) {
      emit(parsed);
    }
  };

  // ColorSwatchPickerItem throws on an unparseable colour, which would take
  // the whole tree down, so anything that fails to parse is dropped.
  const parsedSwatches = React.useMemo(
    () =>
      (swatches ?? []).flatMap((swatch) => {
        const parsed = tryParse(swatch);
        return parsed ? [{ key: swatch, value: parsed.toString("css") }] : [];
      }),
    [swatches],
  );

  const scale = FIELD_SIZE[size];
  const isInvalid = error || (draft !== null && tryParse(draft) === null);

  return (
    <div
      ref={ref}
      role="group"
      className={cn(
        FIELD_GROUP,
        scale.height,
        scale.text,
        "gap-2 pl-2 pr-2.5",
        fieldErrorClass(isInvalid),
        isInvalid && FOCUS_RING_WITHIN_INVALID,
        disabled && "cursor-not-allowed opacity-50",
        className,
      )}
    >
      <Popover open={open} onOpenChange={setOpen}>
        <Popover.Trigger asChild>
          <button
            type="button"
            disabled={disabled || browserProps.readOnly}
            aria-label={ariaLabel ?? "Choose colour"}
            aria-haspopup="dialog"
            aria-expanded={open}
            className={cn(
              "shrink-0 cursor-pointer overflow-hidden rounded-md border border-border",
              TRIGGER_SWATCH_SIZE[size],
              MOTION_INTERACTIVE,
              FOCUS_RING,
              "hover:border-ring disabled:pointer-events-none",
            )}
          >
            <ColorPickerSwatch
              color={color}
              className="size-full rounded-none border-0"
            />
          </button>
        </Popover.Trigger>

        <Popover.Content align="start" sideOffset={8} className="w-60 p-3">
          <ColorPickerRoot value={color} onChange={commit}>
            <ColorPickerArea
              colorSpace="hsb"
              xChannel="saturation"
              yChannel="brightness"
              className="h-32"
            />
            <ColorPickerSlider channel="hue" colorSpace="hsb" />
            {showAlpha && <ColorPickerSlider channel="alpha" />}

            {parsedSwatches.length > 0 && (
              <ColorPickerSwatches aria-label="Preset colours">
                {parsedSwatches.map((swatch) => (
                  <ColorPickerSwatchItem
                    key={swatch.key}
                    color={swatch.value}
                    className="size-6"
                  />
                ))}
              </ColorPickerSwatches>
            )}
          </ColorPickerRoot>
        </Popover.Content>
      </Popover>

      <input
        id={id}
        type="text"
        {...browserFieldProps(browserProps, {
          autoComplete: "off",
          inputMode: "text",
          spellCheck: false,
        })}
        disabled={disabled}
        placeholder={placeholder}
        aria-invalid={isInvalid || undefined}
        {...(ariaLabel ? { "aria-label": ariaLabel } : {})}
        value={draft ?? serialised}
        onChange={(event) => handleTextChange(event.target.value)}
        onBlur={finishTyping}
        onKeyDown={(event) => {
          if (event.key === "Enter") finishTyping();
        }}
        className={cn(
          "min-w-0 flex-1 bg-transparent font-mono uppercase outline-none",
          "placeholder:text-muted-foreground placeholder:normal-case",
          "disabled:cursor-not-allowed",
        )}
      />

      {name && (
        <input
          type="hidden"
          name={name}
          form={browserProps.form}
          value={serialised}
          disabled={disabled}
        />
      )}
    </div>
  );
});
ColorPickerTrigger.displayName = "ColorPicker.Trigger";

const ColorPicker = Object.assign(ColorPickerRoot, {
  Area: ColorPickerArea,
  Slider: ColorPickerSlider,
  Field: ColorPickerField,
  Swatch: ColorPickerSwatch,
  Swatches: ColorPickerSwatches,
  SwatchItem: ColorPickerSwatchItem,
  Trigger: ColorPickerTrigger,
});

// Re-exported so callers can build Color values without a second dependency.
export { ColorPicker, parseColor };
