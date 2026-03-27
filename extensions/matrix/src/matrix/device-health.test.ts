import { describe, expect, it } from "vitest";
import { isCrixlyManagedMatrixDevice, summarizeMatrixDeviceHealth } from "./device-health.js";

describe("matrix device health", () => {
  it("detects Crixly-managed device names", () => {
    expect(isCrixlyManagedMatrixDevice("Crixly Gateway")).toBe(true);
    expect(isCrixlyManagedMatrixDevice("Crixly Debug")).toBe(true);
    expect(isCrixlyManagedMatrixDevice("Element iPhone")).toBe(false);
    expect(isCrixlyManagedMatrixDevice(null)).toBe(false);
  });

  it("summarizes stale Crixly-managed devices separately from the current device", () => {
    const summary = summarizeMatrixDeviceHealth([
      {
        deviceId: "du314Zpw3A",
        displayName: "Crixly Gateway",
        current: true,
      },
      {
        deviceId: "BritdXC6iL",
        displayName: "Crixly Gateway",
        current: false,
      },
      {
        deviceId: "G6NJU9cTgs",
        displayName: "Crixly Debug",
        current: false,
      },
      {
        deviceId: "phone123",
        displayName: "Element iPhone",
        current: false,
      },
    ]);

    expect(summary.currentDeviceId).toBe("du314Zpw3A");
    expect(summary.currentCrixlyDevices).toEqual([
      expect.objectContaining({ deviceId: "du314Zpw3A" }),
    ]);
    expect(summary.staleCrixlyDevices).toEqual([
      expect.objectContaining({ deviceId: "BritdXC6iL" }),
      expect.objectContaining({ deviceId: "G6NJU9cTgs" }),
    ]);
  });
});
