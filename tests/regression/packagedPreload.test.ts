import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("packaged preload wiring", () => {
  it("uses a CommonJS preload file for packaged Electron", () => {
    expect(readFileSync("electron/main/index.ts", "utf8")).toContain(' "../preload/index.cjs"');
  });

  it("build script copies the CommonJS preload into dist-electron", () => {
    const pkg = JSON.parse(readFileSync("package.json", "utf8"));

    expect(pkg.scripts["build:electron"]).toContain("copy-preload.cjs");
  });
});
