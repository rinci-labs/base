import { Switch } from "@rinci-labs/ui";
import * as React from "react";
import { ComponentDoc } from "../../component-doc";

export function SwitchPage() {
  return (
    <ComponentDoc
      name="Switch"
      description="On/off control in three sizes."
      examples={[
        {
          title: "Sizes",
          description: "sm, default, and lg.",
          preview: (
            <div className="flex items-center gap-8">
              {(["sm", "default", "lg"] as const).map((size) => (
                <div key={size} className="flex flex-col items-center gap-2">
                  <Switch size={size} defaultChecked />
                  <span className="text-xs text-muted-foreground">{size}</span>
                </div>
              ))}
            </div>
          ),
          code: `<Switch size="sm" />
<Switch size="default" />
<Switch size="lg" />`,
        },
        {
          title: "States",
          description: "Checked and unchecked.",
          preview: (
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <Switch defaultChecked />
                <span className="text-sm text-muted-foreground">On</span>
              </div>
              <div className="flex items-center gap-3">
                <Switch />
                <span className="text-sm text-muted-foreground">Off</span>
              </div>
            </div>
          ),
          code: `<Switch defaultChecked />
<Switch />`,
        },
        {
          title: "With label",
          description:
            "Wrap switch and text in a label. Dim the whole row when disabled.",
          preview: (
            <div className="flex w-full max-w-xs flex-col gap-3">
              {[
                { label: "Email notifications", on: true, disabled: false },
                { label: "Push notifications", on: false, disabled: false },
                {
                  label: "SMS alerts (unavailable)",
                  on: false,
                  disabled: true,
                },
              ].map(({ label, on, disabled }) => (
                <label
                  key={label}
                  className={[
                    "flex items-center justify-between gap-4",
                    disabled
                      ? "cursor-not-allowed opacity-50"
                      : "cursor-pointer",
                  ].join(" ")}
                >
                  <span className="text-sm font-medium">{label}</span>
                  <Switch defaultChecked={on} disabled={disabled} />
                </label>
              ))}
            </div>
          ),
          code: `<label className={disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}>
  <span className="text-sm font-medium">Email notifications</span>
  <Switch defaultChecked disabled={disabled} />
</label>`,
        },
        {
          title: "Controlled",
          description: "Use checked with onCheckedChange.",
          preview: <ControlledSwitch />,
          code: `const [on, setOn] = React.useState(false);

<Switch checked={on} onCheckedChange={setOn} />
<p>{on ? "Enabled" : "Disabled"}</p>`,
        },
        {
          title: "Inline label",
          description: "Children render as the label next to the track.",
          preview: (
            <Switch defaultChecked>Renew subscription automatically</Switch>
          ),
          code: `<Switch defaultChecked>Renew subscription automatically</Switch>`,
        },
        {
          title: "Settings row",
          description: "A title and help text beside the switch.",
          preview: (
            <div className="w-full max-w-sm divide-y divide-border rounded-lg border border-border">
              <div className="flex items-center justify-between gap-4 p-4">
                <div className="space-y-0.5">
                  <p id="sw-2fa" className="text-sm font-medium">
                    Two-factor authentication
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Ask for a code at every sign-in.
                  </p>
                </div>
                <Switch defaultChecked aria-labelledby="sw-2fa" />
              </div>
              <div className="flex items-center justify-between gap-4 p-4">
                <div className="space-y-0.5">
                  <p id="sw-alerts" className="text-sm font-medium">
                    Sign-in alerts
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Email me about sign-ins from new devices.
                  </p>
                </div>
                <Switch aria-labelledby="sw-alerts" />
              </div>
            </div>
          ),
          code: `<div className="flex items-center justify-between gap-4 p-4">
  <div className="space-y-0.5">
    <p id="two-factor" className="text-sm font-medium">
      Two-factor authentication
    </p>
    <p className="text-xs text-muted-foreground">
      Ask for a code at every sign-in.
    </p>
  </div>
  <Switch defaultChecked aria-labelledby="two-factor" />
</div>
<div className="flex items-center justify-between gap-4 p-4">
  <div className="space-y-0.5">
    <p id="alerts" className="text-sm font-medium">Sign-in alerts</p>
    <p className="text-xs text-muted-foreground">
      Email me about sign-ins from new devices.
    </p>
  </div>
  <Switch aria-labelledby="alerts" />
</div>`,
        },
        {
          title: "Dependent switches",
          description: "A main switch disables the options below it.",
          preview: <DependentSwitches />,
          code: `const [enabled, setEnabled] = React.useState(true);

<Switch checked={enabled} onCheckedChange={setEnabled}>
  Email notifications
</Switch>
<Switch size="sm" defaultChecked disabled={!enabled}>
  Mentions and replies
</Switch>
<Switch size="sm" disabled={!enabled}>
  Weekly summary
</Switch>`,
        },
      ]}
      props={[
        {
          name: "size",
          type: '"sm" | "default" | "lg"',
          default: '"default"',
          description: "Size of the track and thumb.",
        },
        {
          name: "checked",
          type: "boolean",
          description: "Controlled checked state.",
        },
        {
          name: "defaultChecked",
          type: "boolean",
          description: "Initial checked state (uncontrolled).",
        },
        {
          name: "onCheckedChange",
          type: "(checked: boolean) => void",
          description: "Called when the state changes.",
        },
        {
          name: "disabled",
          type: "boolean",
          description:
            "Disables the switch. Add opacity-50 to the row to dim the label.",
        },
      ]}
    />
  );
}

function ControlledSwitch() {
  const [on, setOn] = React.useState(false);
  return (
    <div className="flex flex-col items-center gap-3">
      <Switch checked={on} onCheckedChange={setOn} />
      <p className="text-sm text-muted-foreground">
        Dark mode:{" "}
        <span className="font-medium text-foreground">{on ? "on" : "off"}</span>
      </p>
    </div>
  );
}

function DependentSwitches() {
  const [enabled, setEnabled] = React.useState(true);
  return (
    <div className="flex flex-col gap-3">
      <Switch checked={enabled} onCheckedChange={setEnabled}>
        Email notifications
      </Switch>
      <div className="flex flex-col gap-2.5 pl-4">
        <Switch size="sm" defaultChecked disabled={!enabled}>
          Mentions and replies
        </Switch>
        <Switch size="sm" disabled={!enabled}>
          Weekly summary
        </Switch>
      </div>
    </div>
  );
}
