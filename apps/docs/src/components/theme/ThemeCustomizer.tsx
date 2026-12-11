import {
  Alert,
  Avatar,
  Badge,
  Button,
  Card,
  Checkbox,
  ColorPicker,
  Input,
  parseColor,
  Progress,
  Skeleton,
  Slider,
  Switch,
  ToggleGroup,
  useCopyToClipboard,
} from "@rinci-labs/ui";
import { cn } from "@rinci-labs/utils";
import { Check, Copy, RotateCcw } from "lucide-react";
import type * as React from "react";
import { useMemo } from "react";
import { ThemeModeToggle } from "../ThemeModeToggle";
import {
  CURATED_COLOR_PRESETS,
  CURATED_SURFACE_PRESETS,
  getColorPresetByName,
  hslTripleToCss,
  RADIUS_PRESETS,
  THEME_PACKS,
} from "./presets";
import { useThemeState } from "./use-theme-state";

export function ThemeCustomizer() {
  const theme = useThemeState();
  const { selection } = theme;

  const css = useCopyToClipboard();

  const accent =
    selection.customAccent ?? getColorPresetByName(selection.preset);
  const accentCss = useMemo(() => hslTripleToCss(accent.light), [accent.light]);
  const accentColor = useMemo(() => {
    try {
      return parseColor(accentCss);
    } catch {
      return parseColor("hsl(0, 0%, 0%)");
    }
  }, [accentCss]);

  const activePack = THEME_PACKS.find(
    (pack) =>
      !selection.customAccent &&
      pack.color === selection.preset &&
      pack.surface === selection.surface &&
      pack.radius === selection.radius,
  );

  const chip = (active: boolean) =>
    cn(
      "inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-md border px-2.5 text-xs font-medium transition-colors",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
      active
        ? "border-foreground bg-foreground text-background"
        : "border-border text-muted-foreground hover:border-foreground/30 hover:text-foreground",
    );

  return (
    <div className="flex flex-col gap-4">
      <Card className="overflow-hidden">
        <ControlRow label="Preset">
          {THEME_PACKS.map((pack) => (
            <button
              key={pack.name}
              type="button"
              aria-pressed={activePack?.name === pack.name}
              onClick={() => theme.applyPack(pack)}
              className={chip(activePack?.name === pack.name)}
            >
              {pack.name}
            </button>
          ))}
        </ControlRow>

        <ControlRow label="Accent">
          {CURATED_COLOR_PRESETS.map((preset) => {
            const isActive =
              !selection.customAccent && selection.preset === preset.name;
            return (
              <button
                key={preset.name}
                type="button"
                title={preset.name}
                aria-label={preset.name}
                aria-pressed={isActive}
                onClick={() => theme.update({ preset: preset.name })}
                className={cn(
                  "flex size-7 cursor-pointer items-center justify-center rounded-full border border-border transition-transform hover:scale-105",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background",
                  isActive && "ring-2 ring-foreground ring-offset-2",
                )}
                style={{ background: preset.swatch }}
              >
                {isActive && (
                  <Check className="size-3.5 text-background" strokeWidth={3} />
                )}
              </button>
            );
          })}
          <ColorPicker
            value={accentColor}
            onChange={(next) => theme.setCustomAccent(next.toString("hsl"))}
            className="ml-1 w-28"
          >
            <ColorPicker.Field size="sm" aria-label="Custom accent" />
          </ColorPicker>
        </ControlRow>

        <ControlRow label="Surface">
          {CURATED_SURFACE_PRESETS.map((surface) => (
            <button
              key={surface.name}
              type="button"
              aria-pressed={selection.surface === surface.name}
              onClick={() => theme.update({ surface: surface.name })}
              className={chip(selection.surface === surface.name)}
            >
              {surface.name}
            </button>
          ))}
        </ControlRow>

        <ControlRow label="Radius">
          {RADIUS_PRESETS.map((preset) => (
            <button
              key={preset.value}
              type="button"
              aria-pressed={selection.radius === preset.value}
              onClick={() => theme.update({ radius: preset.value })}
              className={chip(selection.radius === preset.value)}
            >
              <span
                aria-hidden="true"
                className="block size-3 border-l-2 border-t-2 border-current"
                style={{ borderTopLeftRadius: preset.value }}
              />
              {preset.name}
            </button>
          ))}
        </ControlRow>

        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
          <ThemeModeToggle />
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              leftIcon={<RotateCcw />}
              onPress={theme.reset}
            >
              Reset
            </Button>
            <Button
              size="sm"
              leftIcon={css.copied ? <Check /> : <Copy />}
              onPress={() => void css.copy(theme.toCSS())}
            >
              {css.copied ? "Copied" : "Copy CSS"}
            </Button>
          </div>
        </div>
      </Card>

      <div className="grid min-w-0 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
        <PreviewCell label="Buttons">
          <div className="flex flex-wrap gap-2">
            <Button size="sm">Primary</Button>
            <Button size="sm" variant="secondary">
              Secondary
            </Button>
            <Button size="sm" variant="outline">
              Outline
            </Button>
            <Button size="sm" variant="ghost">
              Ghost
            </Button>
            <Button size="sm" variant="destructive">
              Delete
            </Button>
          </div>
        </PreviewCell>

        <PreviewCell label="Field">
          <div className="flex flex-col gap-2">
            <Input placeholder="you@company.com" aria-label="Preview input" />
            <Checkbox defaultSelected>Remember me</Checkbox>
          </div>
        </PreviewCell>

        <PreviewCell label="View">
          <ToggleGroup
            variant="segmented"
            selectionMode="single"
            defaultSelectedKeys={["week"]}
            disallowEmptySelection
            aria-label="Preview range"
            className="self-start"
          >
            <ToggleGroup.Item id="day" size="sm">
              Day
            </ToggleGroup.Item>
            <ToggleGroup.Item id="week" size="sm">
              Week
            </ToggleGroup.Item>
            <ToggleGroup.Item id="month" size="sm">
              Month
            </ToggleGroup.Item>
          </ToggleGroup>
        </PreviewCell>

        <PreviewCell label="Status">
          <div className="flex flex-wrap items-center gap-2">
            <Badge>Default</Badge>
            <Badge variant="success">Success</Badge>
            <Badge variant="warning">Warning</Badge>
            <Badge variant="destructive">Error</Badge>
            <Badge variant="outline">Outline</Badge>
          </div>
        </PreviewCell>

        <PreviewCell label="Toggle">
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm">Notifications</span>
            <Switch defaultSelected aria-label="Preview switch" />
          </div>
        </PreviewCell>

        <PreviewCell label="People">
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2">
              {["AK", "RN", "SP"].map((initials) => (
                <Avatar key={initials} size="sm" className="ring-2 ring-card">
                  <Avatar.Fallback>{initials}</Avatar.Fallback>
                </Avatar>
              ))}
            </div>
            <span className="text-sm text-muted-foreground">3 online</span>
          </div>
        </PreviewCell>

        <PreviewCell label="Range">
          <Slider size="sm" defaultValue={64} aria-label="Preview slider" />
        </PreviewCell>

        <PreviewCell label="Progress">
          <Progress value={72} aria-label="Preview progress" />
        </PreviewCell>

        <PreviewCell label="Loading">
          <div className="flex flex-col gap-2">
            <Skeleton className="h-3 w-3/4" />
            <Skeleton className="h-3 w-1/2" />
          </div>
        </PreviewCell>

        <PreviewCell label="Alert" className="sm:col-span-2 lg:col-span-3">
          <Alert variant="success">
            <Alert.Body>
              <Alert.Title>Deploy finished</Alert.Title>
              <Alert.Description>
                Production is running the new build.
              </Alert.Description>
            </Alert.Body>
          </Alert>
        </PreviewCell>
      </div>
    </div>
  );
}

function ControlRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2 border-b border-border/60 px-4 py-3 sm:flex-row sm:items-center sm:gap-4">
      <span className="w-16 shrink-0 text-sm text-muted-foreground">
        {label}
      </span>
      <div className="flex min-w-0 flex-wrap items-center gap-1.5">
        {children}
      </div>
    </div>
  );
}

function PreviewCell({
  label,
  className,
  children,
}: {
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("flex flex-col gap-3 bg-card p-4", className)}>
      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
        {label}
      </p>
      {children}
    </div>
  );
}
