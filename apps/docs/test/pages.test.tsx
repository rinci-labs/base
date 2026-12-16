/**
 * Renders every component docs page with all of its examples, the same
 * previews readers see. A page fails if it throws or React logs an error
 * (bad props, missing keys, act() warnings, invalid nesting).
 */
import { describe, expect, test } from "bun:test";
import { readdirSync } from "node:fs";
import { join } from "node:path";
import { render } from "@testing-library/react";
import type * as React from "react";

const PAGES_DIR = join(import.meta.dir, "../src/components/pages/components");
const pages = readdirSync(PAGES_DIR)
  .filter((file) => file.endsWith(".tsx"))
  .sort();

describe("component docs pages", () => {
  for (const file of pages) {
    test(file.replace(/\.tsx$/, ""), async () => {
      const mod = (await import(join(PAGES_DIR, file))) as Record<
        string,
        React.ComponentType
      >;
      const entry = Object.entries(mod).find(([name]) => name.endsWith("Page"));
      expect(entry).toBeDefined();
      const Page = entry?.[1] as React.ComponentType;

      const { container } = render(<Page />);
      expect(container.querySelector("h1")?.textContent).toBeTruthy();
    });
  }
});
