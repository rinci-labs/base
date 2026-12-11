#!/usr/bin/env bun
/**
 * Creates one GitHub release per release group after a publish, instead of
 * one per package.
 *
 *   PUBLISHED='[{"name":"@rinci/ui","version":"1.0.0"}]' \
 *     bun scripts/github-release.ts [--dry-run]
 *
 * `PUBLISHED` is changesets/action's `publishedPackages` output. Each group
 * that published something gets a tag and a release whose notes are the
 * group's CHANGELOG section for that version. A tag that already exists is
 * left alone, so re-running the workflow is safe.
 */
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

interface Group {
  /** Tag and title prefix, e.g. "v" gives tag `v1.0.0`. */
  tagPrefix: string;
  title: string;
  /** Packages in the group. The first one's CHANGELOG supplies the notes. */
  packages: { name: string; dir: string }[];
}

/** Keep in step with the `fixed` groups in `.changeset/config.json`. */
export const GROUPS: Group[] = [
  {
    tagPrefix: "v",
    title: "Rinci UI",
    packages: [
      { name: "@rinci/ui", dir: "packages/ui" },
      { name: "@rinci/utils", dir: "packages/utils" },
      { name: "@rinci/styles", dir: "packages/styles" },
      { name: "@rinci/forms", dir: "packages/forms" },
      { name: "@rinci/query", dir: "packages/query" },
    ],
  },
  {
    tagPrefix: "adapters-v",
    title: "Rinci UI adapters",
    packages: [
      { name: "@rinci/solid", dir: "packages/solid" },
      { name: "@rinci/vue", dir: "packages/vue" },
      { name: "@rinci/svelte", dir: "packages/svelte" },
    ],
  },
  {
    tagPrefix: "mcp-v",
    title: "Rinci UI MCP",
    packages: [{ name: "@rinci/mcp", dir: "packages/mcp" }],
  },
];

const dryRun = process.argv.includes("--dry-run");
const published = JSON.parse(process.env.PUBLISHED || "[]") as {
  name: string;
  version: string;
}[];

for (const group of GROUPS) {
  const released = published.filter((pkg) =>
    group.packages.some((member) => member.name === pkg.name),
  );
  const version = released[0]?.version;
  if (!version) continue;

  const tag = `${group.tagPrefix}${version}`;
  if (tagExists(tag)) {
    console.log(`github-release: ${tag} already exists, skipping.`);
    continue;
  }

  const notes = buildNotes(group, version, released);
  const title = `${group.title} ${version}`;
  const prerelease = version.startsWith("0.") || version.includes("-");

  if (dryRun) {
    console.log(`--- ${tag}: ${title}${prerelease ? " (pre-release)" : ""}`);
    console.log(notes);
    continue;
  }

  const notesFile = join(tmpdir(), `release-notes-${tag}.md`);
  writeFileSync(notesFile, notes);
  execFileSync(
    "gh",
    [
      "release",
      "create",
      tag,
      "--title",
      title,
      "--notes-file",
      notesFile,
      "--target",
      process.env.GITHUB_SHA || "HEAD",
      ...(prerelease ? ["--prerelease"] : []),
    ],
    { stdio: "inherit" },
  );
}

function buildNotes(
  group: Group,
  version: string,
  released: { name: string; version: string }[],
): string {
  const lead = group.packages[0];
  const section = lead ? changelogSection(lead.dir, version) : "";
  const names = released.map((pkg) => pkg.name).sort();
  const install = names.map((name) => `${name}@${version}`).join(" ");

  return [
    section.trim() || "_No changelog entry._",
    "",
    "### Packages",
    "",
    ...names.map(
      (name) =>
        `- [\`${name}@${version}\`](https://www.npmjs.com/package/${name}/v/${version})`,
    ),
    "",
    "```sh",
    `bun add ${install}`,
    "```",
    "",
  ].join("\n");
}

/** The body under `## <version>` in a package CHANGELOG, up to the next `## `. */
function changelogSection(dir: string, version: string): string {
  let text = "";
  try {
    text = readFileSync(join(dir, "CHANGELOG.md"), "utf8");
  } catch {
    return "";
  }
  const lines = text.split("\n");
  const start = lines.findIndex((line) => line.trim() === `## ${version}`);
  if (start < 0) return "";
  const rest = lines.slice(start + 1);
  const end = rest.findIndex((line) => line.startsWith("## "));
  return (end < 0 ? rest : rest.slice(0, end)).join("\n");
}

function tagExists(tag: string): boolean {
  try {
    execFileSync("git", ["ls-remote", "--exit-code", "--tags", "origin", tag], {
      stdio: "ignore",
    });
    return true;
  } catch {
    return false;
  }
}
