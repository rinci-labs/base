import { Badge } from "@rinci-labs/ui";
import { cn } from "@rinci-labs/utils";
import type * as React from "react";
import { docsLayout } from "../../lib/docs-layout";
import { CORE_SET } from "../../lib/frameworks";
import { CodeBlock } from "../code-block";
import { DocPageHeader } from "../docs/doc-page-header";
import { FrameworkSwitch, useFramework } from "../framework-switch";
import { PkgTabs } from "../pkg-tabs";

function Step({
  id,
  n,
  title,
  description,
  children,
}: {
  id: string;
  n: number;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn(
        docsLayout.scrollAnchor,
        "grid gap-4 border-t border-border/60 py-8 first:border-t-0 first:pt-0 sm:grid-cols-[2rem_minmax(0,1fr)]",
      )}
    >
      <span className="flex size-7 items-center justify-center rounded-md border border-border bg-muted/50 font-mono text-xs tabular-nums text-muted-foreground">
        {n}
      </span>
      <div className="min-w-0 space-y-4">
        <div className="space-y-1">
          <h2 className="text-base font-semibold tracking-tight">{title}</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>
        </div>
        {children}
      </div>
    </section>
  );
}

export function InstallationPage() {
  const [framework] = useFramework();
  const isReact = framework.id === "react";

  return (
    <article className={docsLayout.article}>
      <DocPageHeader
        eyebrow="Guide"
        title="Installation"
        description="Pick a framework. The steps below follow it."
      >
        <FrameworkSwitch />
      </DocPageHeader>

      <div>
        <Step
          id="install"
          n={1}
          title="Install the package"
          description="Needs Tailwind CSS v4."
        >
          <PkgTabs packages={framework.pkg} />
        </Step>

        <Step
          id="styles"
          n={2}
          title="Add the theme"
          description="In your root CSS file. Adjust the @source path to reach node_modules."
        >
          <CodeBlock filename="app.css" lang="css" code={framework.css} />
        </Step>

        <Step
          id="use"
          n={3}
          title="Use a component"
          description="Named exports. Variants are props."
        >
          <CodeBlock
            filename={framework.file}
            lang={framework.lang}
            code={framework.usage}
          />
        </Step>

        <Step
          id="dark-mode"
          n={4}
          title="Dark mode"
          description="Toggle the dark class on any ancestor."
        >
          <CodeBlock
            filename="theme.ts"
            lang="ts"
            code={`document.documentElement.classList.toggle("dark", prefersDark);`}
          />
        </Step>

        <Step
          id="theme"
          n={5}
          title="Theme"
          description="Override the CSS variables after the import."
        >
          <CodeBlock
            filename="app.css"
            lang="css"
            code={`:root {
  --primary: 221 83% 53%;
  --primary-foreground: 0 0% 100%;
  --ring: 221 83% 53%;
  --radius: 0.625rem;
}

.dark {
  --primary: 217 91% 68%;
  --primary-foreground: 222 47% 8%;
  --ring: 217 91% 68%;
}`}
          />
        </Step>

        <Step
          id="next"
          n={6}
          title={isReact ? "Forms and data" : "Components"}
          description={
            isReact
              ? "Optional packages."
              : `${CORE_SET.length} components today. React has the full set.`
          }
        >
          {isReact ? (
            <div className="space-y-4">
              <PkgTabs packages="@rinci-labs/forms @rinci-labs/query" />
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-1.5">
                {CORE_SET.map((name) => (
                  <Badge key={name} variant="ghost">
                    {name}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </Step>
      </div>
    </article>
  );
}
