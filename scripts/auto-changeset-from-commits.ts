#!/usr/bin/env bun
/**
 * Turns the conventional commits of a push into changesets, one per commit.
 *
 *   bun scripts/auto-changeset-from-commits.ts <from-sha> <to-sha>
 *
 * Rules:
 * - A push that adds or edits a file in `.changeset/` already carries a
 *   hand-written changeset, so nothing is generated for it.
 * - Each commit bumps only the packages whose files it touched.
 * - `type!:` or a `BREAKING CHANGE` footer is major, `feat` is minor, and
 *   `fix`, `perf` and `refactor` are patch. `docs`, `chore`, `test`, `ci`,
 *   `build` and `style` commits do not release anything.
 * - A package still below 1.0.0 never gets a major bump from a commit: the
 *   breaking change becomes a minor, as semver allows before 1.0. Going to
 *   1.0 is a decision made in a hand-written changeset.
 * - The commit subject, without its type prefix, is the changelog line.
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Bump = "major" | "minor" | "patch";

const RANK: Record<Bump, number> = { patch: 0, minor: 1, major: 2 };
const RELEASING_TYPES = new Set(["feat", "fix", "perf", "refactor", "revert"]);

const [, , fromArg, toArg] = process.argv;
const toSha = toArg?.trim() || git("rev-parse", "HEAD");
const fromSha = resolveFromSha(fromArg, toSha);

if (!fromSha || !toSha) {
  console.log("auto-changeset: no commit range, skipping.");
  process.exit(0);
}

const range = `${fromSha}..${toSha}`;
const changedInRange = git("diff", "--name-only", range)
  .split("\n")
  .filter(Boolean);

if (changedInRange.some((file) => /^\.changeset\/.+\.md$/.test(file))) {
  console.log(
    "auto-changeset: this push brings its own changeset, nothing to generate.",
  );
  process.exit(0);
}

const shas = git("rev-list", "--no-merges", "--reverse", range)
  .split("\n")
  .filter(Boolean);

let written = 0;

for (const sha of shas) {
  const message = git("log", "-1", "--format=%B", sha);
  const subject = message.split("\n")[0] ?? "";
  const parsed = parseSubject(subject);
  if (!parsed) continue;

  const breaking = parsed.breaking || /^BREAKING[ -]CHANGE:/m.test(message);
  if (!breaking && !RELEASING_TYPES.has(parsed.type)) continue;

  const bump: Bump = breaking
    ? "major"
    : parsed.type === "feat"
      ? "minor"
      : "patch";

  const files = git(
    "diff-tree",
    "--no-commit-id",
    "--name-only",
    "-r",
    sha,
  ).split("\n");

  const packages = new Map<string, Bump>();
  for (const file of files) {
    const match = file.match(/^packages\/([^/]+)\//);
    if (!match) continue;
    const pkg = readPackage(`packages/${match[1]}`);
    if (!pkg) continue;
    const capped = bump === "major" && isPreOne(pkg.version) ? "minor" : bump;
    const current = packages.get(pkg.name);
    if (!current || RANK[capped] > RANK[current]) {
      packages.set(pkg.name, capped);
    }
  }

  if (packages.size === 0) continue;

  mkdirSync(".changeset", { recursive: true });
  const file = `.changeset/auto-${sha.slice(0, 7)}.md`;
  if (existsSync(file)) continue;

  const header = [...packages]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([name, type]) => `"${name}": ${type}`)
    .join("\n");
  writeFileSync(file, `---\n${header}\n---\n\n${parsed.summary}\n`, "utf8");
  written += 1;
  console.log(`auto-changeset: ${file} (${[...packages.keys()].join(", ")})`);
}

if (written === 0) {
  console.log("auto-changeset: no releasable commits in this push.");
}

function parseSubject(subject: string) {
  const match = subject.match(
    /^(?<type>[a-z]+)(?:\((?<scope>[^)]+)\))?(?<bang>!)?:\s*(?<text>.+)$/i,
  );
  if (!match?.groups) return null;
  const text = match.groups.text?.trim() ?? "";
  if (!text) return null;
  return {
    type: (match.groups.type ?? "").toLowerCase(),
    breaking: Boolean(match.groups.bang),
    summary: text.charAt(0).toUpperCase() + text.slice(1),
  };
}

function readPackage(dir: string): { name: string; version: string } | null {
  const path = join(dir, "package.json");
  if (!existsSync(path)) return null;
  const pkg = JSON.parse(readFileSync(path, "utf8")) as {
    name?: string;
    version?: string;
    private?: boolean;
  };
  if (pkg.private || !pkg.name) return null;
  return { name: pkg.name, version: pkg.version ?? "0.0.0" };
}

function isPreOne(version: string): boolean {
  return version.startsWith("0.");
}

function resolveFromSha(from: string | undefined, to: string): string {
  const candidate = from?.trim();
  if (candidate && !/^0+$/.test(candidate)) {
    if (git("cat-file", "-t", candidate) === "commit") return candidate;
  }
  return git("rev-parse", `${to}^`);
}

function git(...args: string[]): string {
  try {
    return execFileSync("git", args, { encoding: "utf8" }).trim();
  } catch {
    return "";
  }
}
