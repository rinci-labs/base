#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { blocks, components } from "./data.generated.js";
import { FRAMEWORKS, installGuide } from "./install.js";

/** The published package version; package.json always ships in the tarball. */
const { version } = JSON.parse(
  readFileSync(new URL("../package.json", import.meta.url), "utf8"),
) as { version: string };

interface ToolResult {
  [key: string]: unknown;
  content: { type: "text"; text: string }[];
  isError?: boolean;
}

interface Tool {
  name: string;
  title: string;
  description: string;
  /** Name and description of the single string argument, if the tool has one. */
  arg?: { name: string; description: string };
  run: (value: string) => ToolResult;
}

function text(value: string): ToolResult {
  return { content: [{ type: "text", text: value }] };
}

function fail(message: string): ToolResult {
  return { isError: true, content: [{ type: "text", text: message }] };
}

function notFound(kind: string, name: string, known: readonly string[]) {
  return fail(`No ${kind} named "${name}". Known: ${known.join(", ")}`);
}

const TOOLS: Tool[] = [
  {
    name: "list_components",
    title: "List components",
    description:
      "List every Rinci UI React component with its import path and exported names.",
    run: () =>
      text(
        components
          .map((c) => `${c.name}, ${c.import}, ${c.exports.join(", ")}`)
          .join("\n"),
      ),
  },
  {
    name: "get_component",
    title: "Get component",
    description:
      "Exports, types, docs link and (where written) usage guidance and an example for one Rinci UI component.",
    arg: {
      name: "name",
      description: 'Component name in kebab-case, for example "button".',
    },
    run: (name) => {
      const component = components.find((c) => c.name === name.toLowerCase());
      return component
        ? text(JSON.stringify(component, null, 2))
        : notFound(
            "component",
            name,
            components.map((c) => c.name),
          );
    },
  },
  {
    name: "list_blocks",
    title: "List blocks",
    description:
      "List the ready-made page sections (blocks) built from Rinci UI components.",
    run: () => text(blocks.map((b) => b.id).join("\n")),
  },
  {
    name: "get_block",
    title: "Get block",
    description:
      "Full source of one block as a single React file, ready to copy into an app.",
    arg: { name: "id", description: 'Block id, for example "stats-overview".' },
    run: (id) => {
      const block = blocks.find((b) => b.id === id);
      return block
        ? text(block.source)
        : notFound(
            "block",
            id,
            blocks.map((b) => b.id),
          );
    },
  },
  {
    name: "get_install_guide",
    title: "Get install guide",
    description:
      "Install and Tailwind CSS setup steps for Rinci UI in one framework.",
    arg: {
      name: "framework",
      description: `Target framework: ${FRAMEWORKS.join(", ")}.`,
    },
    run: (framework) => {
      const match = FRAMEWORKS.find((f) => f === framework.toLowerCase());
      return match
        ? text(installGuide(match))
        : notFound("framework", framework, FRAMEWORKS);
    },
  },
];

const server = new Server(
  { name: "rinci-ui", version },
  { capabilities: { tools: {} } },
);

server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: TOOLS.map((tool) => ({
    name: tool.name,
    title: tool.title,
    description: tool.description,
    annotations: { readOnlyHint: true },
    inputSchema: {
      type: "object" as const,
      properties: tool.arg
        ? {
            [tool.arg.name]: {
              type: "string",
              description: tool.arg.description,
            },
          }
        : {},
      required: tool.arg ? [tool.arg.name] : [],
    },
  })),
}));

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const tool = TOOLS.find((t) => t.name === request.params.name);
  if (!tool) return fail(`Unknown tool "${request.params.name}".`);
  if (!tool.arg) return tool.run("");

  const value = request.params.arguments?.[tool.arg.name];
  if (typeof value !== "string" || value.trim() === "") {
    return fail(`"${tool.arg.name}" is required and must be a string.`);
  }
  return tool.run(value.trim());
});

await server.connect(new StdioServerTransport());
