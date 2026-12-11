import { cn } from "@rinci-labs/utils";
import type * as React from "react";
import { docsLayout } from "../../lib/docs-layout";
import { MCP_CLAUDE_CODE, MCP_CONFIG } from "../../lib/frameworks";
import { CodeBlock } from "../code-block";
import { DocPageHeader, DocSectionHeading } from "../docs/doc-page-header";

const TOOLS = [
  { name: "list_components", returns: "All components and their exports" },
  { name: "get_component", returns: "API, usage notes and an example" },
  { name: "list_blocks", returns: "Block ids" },
  { name: "get_block", returns: "Source of one block" },
  { name: "get_install_guide", returns: "Setup steps for one framework" },
];

const RULES = `## UI

- Use Rinci UI components before writing new ones.
- Ask the \`rinci-ui\` MCP server for a component's API before using it.
- Semantic tokens only: \`bg-background\`, \`text-muted-foreground\`, \`bg-primary\`.
- Variants are props (\`variant\`, \`size\`). Merge classes with \`cn\`.`;

const FILES = [
  { href: "/llms.md", name: "llms.md", note: "Every export" },
  { href: "/llms.txt", name: "llms.txt", note: "Conventions and examples" },
];

function Section({
  id,
  title,
  description,
  children,
}: {
  id: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={cn(docsLayout.scrollAnchor, "space-y-4")}>
      <DocSectionHeading title={title} description={description} />
      {children}
    </section>
  );
}

export function AgentsPage() {
  return (
    <article className={docsLayout.article}>
      <DocPageHeader
        eyebrow="Guide"
        title="Agents"
        description="Give your coding agent the real component API."
      />

      <Section
        id="mcp"
        title="MCP server"
        description="Runs locally. No network requests."
      >
        <CodeBlock filename="Claude Code" lang="bash" code={MCP_CLAUDE_CODE} />
        <CodeBlock
          filename="Cursor, VS Code, Windsurf, Claude Desktop"
          lang="json"
          code={MCP_CONFIG}
        />
      </Section>

      <Section id="tools" title="Tools" description="Five, all read-only.">
        <div className="overflow-hidden rounded-lg border border-border">
          <table className="w-full text-left text-sm">
            <tbody className="divide-y divide-border">
              {TOOLS.map((tool) => (
                <tr key={tool.name}>
                  <td className="whitespace-nowrap px-4 py-2.5 font-mono text-xs">
                    {tool.name}
                  </td>
                  <td className="px-4 py-2.5 text-muted-foreground">
                    {tool.returns}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section
        id="llms-txt"
        title="llms.txt"
        description="Plain text, for agents without MCP."
      >
        <div className="grid gap-3 sm:grid-cols-2">
          {FILES.map((file) => (
            <a
              key={file.href}
              href={file.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-baseline justify-between gap-3 rounded-lg border border-border px-4 py-3 transition-colors hover:border-foreground/25 hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="font-mono text-sm">{file.name}</span>
              <span className="text-sm text-muted-foreground">{file.note}</span>
            </a>
          ))}
        </div>
      </Section>

      <Section
        id="rules"
        title="Project rules"
        description="Paste into AGENTS.md or your editor's rules file."
      >
        <CodeBlock filename="AGENTS.md" lang="md" code={RULES} />
      </Section>
    </article>
  );
}
