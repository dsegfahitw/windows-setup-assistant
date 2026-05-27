import { describe, expect, it } from "vitest";
import { formatUptime } from "@/utils/format";

describe("format utilities", () => {
  it("formats long uptime as days and hours", () => {
    expect(formatUptime(3 * 86400 + 5 * 3600 + 24 * 60)).toBe("3d 5h");
  });

  it("formats short uptime as hours and minutes", () => {
    expect(formatUptime(2 * 3600 + 17 * 60)).toBe("2h 17m");
  });
});
