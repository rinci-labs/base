import {
  Badge,
  Button,
  Card,
  ColorPicker,
  Input,
  parseColor,
  Progress,
  Separator,
  Switch,
  useCopyToClipboard,
} from "@rinci-labs/ui";
import { cn } from "@rinci-labs/utils";
import { Check, Copy, RotateCcw } from "lucide-react";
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
import {
  ChoiceList,
  PopoverLabel,
  SettingGroup,
  SettingRow,
} from "./setting-row";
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

  const activeRadius = RADIUS_PRESETS.find(
    (preset) => preset.value === selection.radius,
  );

  const swatchDot = (color: string) => (
    <span
      aria-hidden="true"
      className="block size-4 rounded-full border border-border"
      style={{ background: color }}
    />
  );

  return (
    <div className="grid gap-4 lg:grid-cols-[17rem_minmax(0,1fr)] lg:items-stretch">
      {/* Control rail, one row per setting, each opening its choices. */}
      <Card className="flex flex-col overflow-hidden">
        <div className="flex h-10 items-center justify-between gap-2 border-b border-border/60 px-4">
          <span className="text-sm font-semibold">Theme</span>
          <ThemeModeToggle />
        </div>

        <SettingGroup>
          <SettingRow
            label="Preset"
            value={activePack?.name ?? "Custom"}
            affordance={swatchDot(accent.swatch)}
            width="w-72"
          >
            {(close) => (
              <ChoiceList
                options={THEME_PACKS.map((pack) => ({
                  id: pack.name,
                  label: pack.name,
                  hint: pack.note ?? `${pack.color} · ${pack.surface}`,
                  swatch: getColorPresetByName(pack.color).swatch,
                }))}
                selected={activePack?.name ?? null}
                onSelect={(name) => {
                  const pack = THEME_PACKS.find((entry) => entry.name === name);
                  if (pack) theme.applyPack(pack);
                  close();
                }}
              />
            )}
          </SettingRow>

          <SettingRow
            label="Accent"
            value={selection.customAccent ? "Custom" : accent.name}
            affordance={swatchDot(accent.swatch)}
            width="w-64"
          >
            {(close) => (
              <div className="flex flex-col gap-3">
                <div>
                  <PopoverLabel>Presets</PopoverLabel>
                  <div className="grid grid-cols-6 gap-1.5 px-1">
                    {CURATED_COLOR_PRESETS.map((preset) => {
                      const isActive =
                        !selection.customAccent &&
                        selection.preset === preset.name;

                      return (
                        <button
                          key={preset.name}
                          type="button"
                          title={preset.name}
                          aria-label={preset.name}
                          aria-pressed={isActive}
                          onClick={() => {
                            theme.update({ preset: preset.name });
                            close();
                          }}
                          className={cn(
                            "flex size-7 cursor-pointer items-center justify-center rounded-full border transition-transform",
                            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background",
                            isActive
                              ? "border-foreground/40"
                              : "border-border hover:scale-105",
                          )}
                          style={{ background: preset.swatch }}
                        >
                          {isActive && (
                            <Check
                              className="size-3.5 text-background"
                              strokeWidth={3}
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <Separator />

                <div>
                  <PopoverLabel>Custom</PopoverLabel>
                  {/* Picking here derives the dark-mode pair from the chosen
                      colour, so both modes stay legible. */}
                  <ColorPicker
                    value={accentColor}
                    onChange={(next) =>
                      theme.setCustomAccent(next.toString("hsl"))
                    }
                    className="gap-2"
                  >
                    <ColorPicker.Area
                      colorSpace="hsb"
                      xChannel="saturation"
                      yChannel="brightness"
                      className="h-24"
                    />
                    <ColorPicker.Slider channel="hue" colorSpace="hsb" />
                    <ColorPicker.Field size="sm" />
                  </ColorPicker>
                </div>
              </div>
            )}
          </SettingRow>

          <SettingRow
            label="Surface"
            value={selection.surface}
            affordance={
              <span
                aria-hidden="true"
                className="block size-4 rounded-sm border border-border bg-card"
              />
            }
          >
            {(close) => (
              <ChoiceList
                options={CURATED_SURFACE_PRESETS.map((surface) => ({
                  id: surface.name,
                  label: surface.name,
                }))}
                selected={selection.surface}
                onSelect={(surface) => {
                  theme.update({ surface });
                  close();
                }}
              />
            )}
          </SettingRow>
        </SettingGroup>

        <Separator />

        <SettingGroup>
          <SettingRow
            label="Radius"
            value={activeRadius?.name ?? selection.radius}
            affordance={
              <span
                aria-hidden="true"
                className="block size-4 border-2 border-foreground/40"
                style={{ borderRadius: selection.radius }}
              />
            }
          >
            {(close) => (
              <ChoiceList
                options={RADIUS_PRESETS.map((preset) => ({
                  id: preset.value,
                  label: preset.name,
                  hint: preset.value,
                }))}
                selected={selection.radius}
                onSelect={(radius) => {
                  theme.update({ radius });
                  close();
                }}
              />
            )}
          </SettingRow>
        </SettingGroup>

        <div className="mt-auto flex gap-2 border-t border-border/60 p-3">
          <Button
            leftIcon={css.copied ? <Check /> : <Copy />}
            onPress={() => void css.copy(theme.toCSS())}
            className="flex-1"
          >
            {css.copied ? "Copied" : "Copy CSS"}
          </Button>
          <Button
            variant="outline"
            size="icon"
            aria-label="Reset theme"
            onPress={theme.reset}
          >
            <RotateCcw />
          </Button>
        </div>
      </Card>

      {/* Preview, built from the real components so it always reflects the
          tokens as they currently are. */}
      <Card className="flex min-w-0 flex-col overflow-hidden">
        <div className="flex h-10 items-center border-b border-border/60 px-4">
          <span className="text-sm font-semibold">Preview</span>
        </div>

        <div className="grid flex-1 gap-4 p-4 sm:grid-cols-2">
          <div className="flex flex-col justify-between gap-3">
            <div className="grid grid-cols-2 gap-2">
              <Button size="sm">Primary</Button>
              <Button size="sm" variant="outline">
                Outline
              </Button>
              <Button size="sm" variant="secondary">
                Secondary
              </Button>
              <Button size="sm" variant="destructive">
                Delete
              </Button>
            </div>
            <Input placeholder="Text input" aria-label="Preview input" />
          </div>

          <div className="flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between gap-3 rounded-lg border border-border px-3 py-2.5">
              <span className="text-sm">Notifications</span>
              <Switch defaultSelected aria-label="Preview switch" />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge>Default</Badge>
              <Badge variant="success">Success</Badge>
              <Badge variant="warning">Warning</Badge>
              <Badge variant="destructive">Error</Badge>
            </div>
            <Progress value={72} aria-label="Preview progress" />
          </div>
        </div>
      </Card>
    </div>
  );
}
