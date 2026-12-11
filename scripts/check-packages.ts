#!/usr/bin/env bun
/**
 * Checks what each package would publish, before it is published.
 *
 *   bun scripts/check-packages.ts
 *
 * For every public package under packages/: runs publint on the manifest, then
 * reads the `npm pack` file list and fails if an entry point named in
 * `exports` is missing, or if anything that should stay private is included.
 * Run it after `bun run build:packages`.
 */
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = join(import.meta.dir, "..");
const PACKAGES = join(ROOT, "packages");
const REQUIRED = ["package.json", "README.md", "LICENSE"];
const FORBIDDEN = [
  /\.test\.[jt]sx?$/,
  /\.stories\.[jt]sx?$/,
  /^tsconfig/,
  /\.tsbuildinfo$/,
];
const npm = process.platform === "win32" ? "npm.cmd" : "npm";

function exportTargets(value: unknown, out: string[] = []): string[] {
  if (typeof value === "string") out.push(value.replace(/^\.\//, ""));
  else if (value && typeof value === "object") {
    for (const child of Object.values(value)) exportTargets(child, out);
  }
  return out;
}

interface PackedTarball {
  files: { path: string }[];
  size: number;
}

/**
 * npm 11 prints `[{ files, size, ... }]`; npm 12 prints
 * `{ "<name>": { files, size, ... } }`. Accept both.
 */
function packResult(output: unknown): PackedTarball | undefined {
  const entry = Array.isArray(output)
    ? output[0]
    : output && typeof output === "object"
      ? Object.values(output)[0]
      : undefined;
  if (!entry || typeof entry !== "object" || !("files" in entry)) {
    return undefined;
  }
  return entry as PackedTarball;
}

let failed = false;

for (const dir of readdirSync(PACKAGES).sort()) {
  const cwd = join(PACKAGES, dir);
  const manifest = join(cwd, "package.json");
  if (!existsSync(manifest)) continue;
  const pkg = JSON.parse(readFileSync(manifest, "utf8"));
  if (pkg.private) continue;

  const problems: string[] = [];

  try {
    execFileSync("bunx", ["publint", "--strict"], {
      cwd,
      stdio: "pipe",
      shell: process.platform === "win32",
    });
  } catch (error) {
    const out = (error as { stdout?: Buffer }).stdout?.toString().trim();
    problems.push(`publint:\n${out ?? String(error)}`);
  }

  const tarball = packResult(
    JSON.parse(
      execFileSync(npm, ["pack", "--dry-run", "--json", "--ignore-scripts"], {
        cwd,
        encoding: "utf8",
        shell: process.platform === "win32",
      }),
    ),
  );
  if (!tarball) {
    problems.push("npm pack --json returned nothing this script can read");
  }
  const files = new Set(tarball?.files.map((file) => file.path) ?? []);

  for (const file of [...REQUIRED, ...exportTargets(pkg.exports)]) {
    if (!files.has(file)) problems.push(`missing from tarball: ${file}`);
  }
  // npm drops a bin entry whose path starts with "./" when publishing, so
  // the command would silently go missing from the published package.
  const bins =
    typeof pkg.bin === "string"
      ? { [pkg.name]: pkg.bin }
      : ((pkg.bin ?? {}) as Record<string, string>);
  for (const [command, target] of Object.entries(bins)) {
    if (target.startsWith("./")) {
      problems.push(`bin "${command}" must not start with "./": ${target}`);
    } else if (!files.has(target)) {
      problems.push(`bin "${command}" target missing from tarball: ${target}`);
    }
  }

  for (const file of files) {
    if (FORBIDDEN.some((pattern) => pattern.test(file))) {
      problems.push(`should not be published: ${file}`);
    }
  }

  const kb = ((tarball?.size ?? 0) / 1024).toFixed(1);
  if (problems.length) {
    failed = true;
    console.error(`✗ ${pkg.name} (${files.size} files, ${kb} kB)`);
    for (const problem of problems) console.error(`  ${problem}`);
  } else {
    console.log(`✓ ${pkg.name} (${files.size} files, ${kb} kB)`);
  }
}

process.exit(failed ? 1 : 0);
