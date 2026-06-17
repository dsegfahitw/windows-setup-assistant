import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("legal and developer metadata", () => {
  it("uses Daniil Kuznietsov across package and legal documents", () => {
    const pkg = JSON.parse(readFileSync("package.json", "utf8"));

    expect(pkg.author).toBe("Daniil Kuznietsov");
    expect(pkg.build.copyright).toContain("Daniil Kuznietsov");
    expect(readFileSync("legal/EULA.txt", "utf8")).toContain("Daniil Kuznietsov");
    expect(readFileSync("README.md", "utf8")).toContain("Daniil Kuznietsov");
  });

  it("ships required legal documents", () => {
    expect(existsSync("legal/EULA.txt")).toBe(true);
    expect(existsSync("legal/PRIVACY_POLICY.md")).toBe(true);
    expect(existsSync("legal/DISCLAIMER.md")).toBe(true);
    expect(existsSync("legal/MIT_LICENSE.md")).toBe(true);
  });

  it("uses a single guarded NSIS license page for assisted installs", () => {
    const pkg = JSON.parse(readFileSync("package.json", "utf8"));
    const installerScript = readFileSync("build/installer.nsh", "utf8");

    expect(pkg.build.nsis.license).toBeNull();
    expect(installerScript).toContain("!macro licensePage");
    expect(installerScript).toContain("WsaLicensePagePre");
    expect(installerScript).toContain("UAC_IsInnerInstance");
    expect(installerScript).toContain("${PROJECT_DIR}\\legal\\EULA.txt");
  });
});
