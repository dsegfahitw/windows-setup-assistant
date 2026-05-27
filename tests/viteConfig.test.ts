import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

describe("vite config", () => {
  it("uses relative asset paths for packaged Electron file loading", () => {
    expect(readFileSync("vite.config.ts", "utf8")).toContain('base: "./"');
  });
});
