import { cn } from "@rinci/utils";
import { ChevronDown, Code2 } from "lucide-react";
import * as React from "react";
import { docsLayout } from "../../lib/docs-layout";
import { CodeBlock } from "../code-block";

interface DocExampleProps {
  preview: React.ReactNode;
  code: string;
  lang?: string;
  filename?: string;
  centered?: boolean;
  className?: string;
  previewClassName?: string;
  /** Show the code without a click. Off by default to keep pages short. */
  defaultOpen?: boolean;
}

export function DocExample({
  preview,
  code,
  lang = "tsx",
  filename,
  centered = true,
  className,
  previewClassName,
  defaultOpen = false,
}: DocExampleProps) {
  const [open, setOpen] = React.useState(defaultOpen);
  const codeId = React.useId();

  return (
    <div
      className={cn(
        docsLayout.preview,
        "overflow-hidden rounded-lg border border-border",
        className,
      )}
    >
      <div
        className={cn(
          "bg-background p-4 sm:p-5",
          centered &&
            "flex min-h-24 items-center justify-center *:min-w-0 *:max-w-full",
          previewClassName,
        )}
      >
        {preview}
      </div>

      <button
        type="button"
        aria-expanded={open}
        aria-controls={codeId}
        onClick={() => setOpen((value) => !value)}
        className="flex h-9 w-full cursor-pointer items-center gap-2 border-t border-border bg-muted/30 px-3 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
      >
        <Code2 className="size-3.5" aria-hidden="true" />
        {open ? "Hide code" : "Show code"}
        <ChevronDown
          className={cn(
            "ml-auto size-3.5 transition-transform",
            open && "rotate-180",
          )}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div id={codeId} className="border-t border-border">
          <CodeBlock
            code={code}
            lang={lang}
            {...(filename ? { filename } : {})}
            variant="embedded"
          />
        </div>
      )}
    </div>
  );
}
