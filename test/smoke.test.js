import { describe, expect, it } from "bun:test";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

describe("repository smoke checks", () => {
  it("has a valid README.md", () => {
    const readme = join(process.cwd(), "README.md");
    expect(existsSync(readme)).toBe(true);
    expect(readFileSync(readme, "utf8").trim().length).toBeGreaterThan(0);
  });

  it("has valid package.json if present", () => {
    const pkgPath = join(process.cwd(), "package.json");
    if (existsSync(pkgPath)) {
      const pkg = JSON.parse(readFileSync(pkgPath, "utf8"));
      expect(typeof pkg.name).toBe("string");
    }
  });
});