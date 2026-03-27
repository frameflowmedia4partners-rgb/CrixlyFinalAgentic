import { describe, expect, it } from "vitest";
import { buildPlatformRuntimeLogHints, buildPlatformServiceStartHints } from "./runtime-hints.js";

describe("buildPlatformRuntimeLogHints", () => {
  it("renders launchd log hints on darwin", () => {
    expect(
      buildPlatformRuntimeLogHints({
        platform: "darwin",
        env: {
          CRIXLY_STATE_DIR: "/tmp/crixly-state",
          CRIXLY_LOG_PREFIX: "gateway",
        },
        systemdServiceName: "crixly-gateway",
        windowsTaskName: "Crixly Gateway",
      }),
    ).toEqual([
      "Launchd stdout (if installed): /tmp/crixly-state/logs/gateway.log",
      "Launchd stderr (if installed): /tmp/crixly-state/logs/gateway.err.log",
    ]);
  });

  it("renders systemd and windows hints by platform", () => {
    expect(
      buildPlatformRuntimeLogHints({
        platform: "linux",
        systemdServiceName: "crixly-gateway",
        windowsTaskName: "Crixly Gateway",
      }),
    ).toEqual(["Logs: journalctl --user -u crixly-gateway.service -n 200 --no-pager"]);
    expect(
      buildPlatformRuntimeLogHints({
        platform: "win32",
        systemdServiceName: "crixly-gateway",
        windowsTaskName: "Crixly Gateway",
      }),
    ).toEqual(['Logs: schtasks /Query /TN "Crixly Gateway" /V /FO LIST']);
  });
});

describe("buildPlatformServiceStartHints", () => {
  it("builds platform-specific service start hints", () => {
    expect(
      buildPlatformServiceStartHints({
        platform: "darwin",
        installCommand: "crixly gateway install",
        startCommand: "crixly gateway",
        launchAgentPlistPath: "~/Library/LaunchAgents/com.crixly.gateway.plist",
        systemdServiceName: "crixly-gateway",
        windowsTaskName: "Crixly Gateway",
      }),
    ).toEqual([
      "crixly gateway install",
      "crixly gateway",
      "launchctl bootstrap gui/$UID ~/Library/LaunchAgents/com.crixly.gateway.plist",
    ]);
    expect(
      buildPlatformServiceStartHints({
        platform: "linux",
        installCommand: "crixly gateway install",
        startCommand: "crixly gateway",
        launchAgentPlistPath: "~/Library/LaunchAgents/com.crixly.gateway.plist",
        systemdServiceName: "crixly-gateway",
        windowsTaskName: "Crixly Gateway",
      }),
    ).toEqual([
      "crixly gateway install",
      "crixly gateway",
      "systemctl --user start crixly-gateway.service",
    ]);
  });
});
