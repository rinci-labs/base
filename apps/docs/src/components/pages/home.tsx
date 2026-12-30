import {
  Badge,
  Button,
  Card,
  ColorPicker,
  Progress,
  Separator,
  Slider,
  Switch,
  TextInput,
  ToggleGroup,
} from "@rinci/ui";
import { cn } from "@rinci/utils";
import { ArrowRight, Bot, LayoutGrid, List, Search } from "lucide-react";
import { useState, type ReactNode } from "react";
import { MCP_CONFIG } from "../../lib/frameworks";
import { CodeBlock } from "../code-block";
import { FrameworkSwitch, useFramework } from "../framework-switch";
import { PkgTabs } from "../pkg-tabs";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background";

const tileHeader = "px-5 pt-5";
const tileContent = "px-5 pb-5 pt-4";

function ShowcaseTile({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <Card
      className={cn("h-full overflow-hidden bg-card/95 shadow-none", className)}
    >
      {children}
    </Card>
  );
}

function ControlsTile() {
  const [view, setView] = useState("grid");
  const [color, setColor] = useState("#6fbf95");

  return (
    <ShowcaseTile>
      <Card.Header className={tileHeader}>
        <Card.Title>Controls</Card.Title>
        <Card.Description>Buttons, color and view mode.</Card.Description>
      </Card.Header>
      <Card.Content className={cn("flex flex-col gap-4", tileContent)}>
        <div className="flex flex-wrap gap-2">
          <Button size="sm">Save</Button>
          <Button size="sm" variant="secondary">
            Draft
          </Button>
          <Button size="sm" variant="outline">
            Preview
          </Button>
        </div>
        <div className="grid gap-3">
          <ColorPicker.Trigger
            value={color}
            onChange={setColor}
            aria-label="Theme accent"
          />
          <ToggleGroup
            variant="segmented"
            selectionMode="single"
            disallowEmptySelection
            selectedKeys={[view]}
            onSelectionChange={(keys) => {
              const [first] = keys;
              if (typeof first === "string") setView(first);
            }}
            aria-label="View"
          >
            <ToggleGroup.Item id="grid" size="sm">
              <LayoutGrid />
              Grid
            </ToggleGroup.Item>
            <ToggleGroup.Item id="list" size="sm">
              <List />
              List
            </ToggleGroup.Item>
          </ToggleGroup>
        </div>
      </Card.Content>
    </ShowcaseTile>
  );
}

function FormTile() {
  return (
    <ShowcaseTile>
      <Card.Header className={tileHeader}>
        <Card.Title>Form field</Card.Title>
        <Card.Description>Input and range controls.</Card.Description>
      </Card.Header>
      <Card.Content className={cn("flex flex-col gap-4", tileContent)}>
        <TextInput placeholder="team@company.com" aria-label="Email" readOnly />
        <Slider label="Density" size="sm" showValue defaultValue={68} />
      </Card.Content>
    </ShowcaseTile>
  );
}

function StatusTile() {
  return (
    <ShowcaseTile>
      <Card.Header
        className={tileHeader}
        action={<Badge variant="success">Stable</Badge>}
      >
        <Card.Title>Status</Card.Title>
        <Card.Description>Progress and preference state.</Card.Description>
      </Card.Header>
      <Card.Content className={cn("flex flex-col gap-4", tileContent)}>
        <Progress value={76} />
        <div className="flex items-center justify-between rounded-md border border-border bg-muted/25 px-3 py-2.5">
          <span className="text-sm text-muted-foreground">Notifications</span>
          <Switch defaultSelected aria-label="Notifications" />
        </div>
      </Card.Content>
    </ShowcaseTile>
  );
}

function SearchTile() {
  return (
    <ShowcaseTile>
      <Card.Header className={tileHeader}>
        <Card.Title>Find docs</Card.Title>
        <Card.Description>Search and jump to component pages.</Card.Description>
      </Card.Header>
      <Card.Content className={cn("flex flex-col gap-3", tileContent)}>
        <div className="flex items-center gap-2 rounded-md border border-border bg-muted/25 px-3 py-2 text-sm text-muted-foreground">
          <Search aria-hidden="true" className="size-4 shrink-0" />
          <span className="min-w-0 flex-1">Search docs</span>
          <kbd className="rounded border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
            K
          </kbd>
        </div>
        <div className="flex flex-col text-sm">
          {["Button", "Color Picker", "Dialog"].map((item, index) => (
            <a
              key={item}
              href="/components"
              className={cn(
                "flex items-center justify-between gap-3 border-t border-border px-1 py-2.5 transition-colors hover:text-primary",
                focusRing,
              )}
            >
              <span>{item}</span>
              {index === 1 && <Badge variant="secondary">New</Badge>}
            </a>
          ))}
        </div>
      </Card.Content>
    </ShowcaseTile>
  );
}

function InstallTile() {
  return (
    <ShowcaseTile>
      <Card.Header className={tileHeader}>
        <Card.Title>Install what you use</Card.Title>
        <Card.Description>Start with UI. Add more later.</Card.Description>
      </Card.Header>
      <Card.Content className={tileContent}>
        <PkgTabs packages="@rinci/ui" />
      </Card.Content>
    </ShowcaseTile>
  );
}

function CodeTile() {
  return (
    <ShowcaseTile>
      <Card.Header className={tileHeader}>
        <Card.Title>Plain imports</Card.Title>
        <Card.Description>
          No generated wrapper layer. Import the component and ship.
        </Card.Description>
      </Card.Header>
      <Card.Content className={tileContent}>
        <pre className="overflow-x-auto rounded-md bg-muted/40 p-3 font-mono text-xs leading-5">
          <code>{`import { Button } from "@rinci/ui";

<Button>Save changes</Button>`}</code>
        </pre>
      </Card.Content>
    </ShowcaseTile>
  );
}

function ComponentShowcase() {
  return (
    <div className="relative mx-auto w-full max-w-6xl">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        <ControlsTile />
        <FormTile />
        <StatusTile />
        <SearchTile />
        <InstallTile />
        <CodeTile />
      </div>
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="flex max-w-xl flex-col gap-3">
      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
        {eyebrow}
      </p>
      <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
        {title}
      </h2>
      <p className="text-base leading-7 text-muted-foreground">{children}</p>
    </div>
  );
}

function FrameworkCode() {
  const [framework] = useFramework();

  return (
    <div className="flex min-w-0 flex-col gap-3">
      <FrameworkSwitch className="self-start" />
      <CodeBlock
        filename={framework.file}
        lang={framework.lang}
        code={framework.usage}
      />
    </div>
  );
}

const sectionClass =
  "mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8";

export function HomePage() {
  return (
    <main className="flex flex-col">
      <section className="border-b border-border px-4 pb-14 pt-16 sm:px-6 sm:pt-24 lg:px-8">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-5 text-center">
          <h1 className="text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
            One component system. Every framework.
          </h1>
          <p className="text-pretty text-base leading-7 text-muted-foreground sm:text-lg">
            Accessible components with one theme, for React, Solid, Vue and
            Svelte.
          </p>
          <div className="mt-1 flex flex-wrap justify-center gap-3">
            <Button href="/installation" size="lg">
              Get started
              <ArrowRight aria-hidden="true" />
            </Button>
            <Button href="/components" variant="outline" size="lg">
              Components
            </Button>
          </div>
        </div>

        <div className="mt-14 sm:mt-16">
          <ComponentShowcase />
        </div>
      </section>

      <section
        className={cn(
          sectionClass,
          "grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]",
        )}
      >
        <div className="flex flex-col gap-6">
          <SectionHeading
            eyebrow="Frameworks"
            title="Same component, your syntax."
          >
            One shared style package. A thin adapter per framework.
          </SectionHeading>
        </div>
        <FrameworkCode />
      </section>

      <Separator />

      <section
        className={cn(
          sectionClass,
          "grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]",
        )}
      >
        <div className="flex flex-col gap-6">
          <SectionHeading
            eyebrow="Agents"
            title="Your agent knows the library."
          >
            A local MCP server gives it the real component API.
          </SectionHeading>
          <div className="flex flex-wrap gap-3">
            <Button href="/agents" variant="outline">
              <Bot aria-hidden="true" />
              Set up agents
            </Button>
            <Button href="/llms.md" variant="ghost">
              llms.md
            </Button>
          </div>
        </div>
        <CodeBlock filename="mcp.json" lang="json" code={MCP_CONFIG} />
      </section>
    </main>
  );
}
