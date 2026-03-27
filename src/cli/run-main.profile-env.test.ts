import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const dotenvState = vi.hoisted(() => {
  const state = {
    profileAtDotenvLoad: undefined as string | undefined,
    containerAtDotenvLoad: undefined as string | undefined,
  };
  return {
    state,
    loadDotEnv: vi.fn(() => {
      state.profileAtDotenvLoad = process.env.CRIXLY_PROFILE;
      state.containerAtDotenvLoad = process.env.CRIXLY_CONTAINER;
    }),
  };
});

const maybeRunCliInContainerMock = vi.hoisted(() =>
  vi.fn((argv: string[]) => ({ handled: false, argv })),
);

vi.mock("./dotenv.js", () => ({
  loadCliDotEnv: dotenvState.loadDotEnv,
}));

vi.mock("../infra/env.js", () => ({
  normalizeEnv: vi.fn(),
}));

vi.mock("../infra/runtime-guard.js", () => ({
  assertSupportedRuntime: vi.fn(),
}));

vi.mock("../infra/path-env.js", () => ({
  ensureCrixlyCliOnPath: vi.fn(),
}));

vi.mock("./route.js", () => ({
  tryRouteCli: vi.fn(async () => true),
}));

vi.mock("./windows-argv.js", () => ({
  normalizeWindowsArgv: (argv: string[]) => argv,
}));

vi.mock("./container-target.js", async (importOriginal) => {
  const actual = await importOriginal<typeof import("./container-target.js")>();
  return {
    ...actual,
    maybeRunCliInContainer: maybeRunCliInContainerMock,
  };
});

import { runCli } from "./run-main.js";

describe("runCli profile env bootstrap", () => {
  const originalProfile = process.env.CRIXLY_PROFILE;
  const originalStateDir = process.env.CRIXLY_STATE_DIR;
  const originalConfigPath = process.env.CRIXLY_CONFIG_PATH;
  const originalContainer = process.env.CRIXLY_CONTAINER;
  const originalGatewayPort = process.env.CRIXLY_GATEWAY_PORT;
  const originalGatewayUrl = process.env.CRIXLY_GATEWAY_URL;
  const originalGatewayToken = process.env.CRIXLY_GATEWAY_TOKEN;
  const originalGatewayPassword = process.env.CRIXLY_GATEWAY_PASSWORD;

  beforeEach(() => {
    delete process.env.CRIXLY_PROFILE;
    delete process.env.CRIXLY_STATE_DIR;
    delete process.env.CRIXLY_CONFIG_PATH;
    delete process.env.CRIXLY_CONTAINER;
    delete process.env.CRIXLY_GATEWAY_PORT;
    delete process.env.CRIXLY_GATEWAY_URL;
    delete process.env.CRIXLY_GATEWAY_TOKEN;
    delete process.env.CRIXLY_GATEWAY_PASSWORD;
    dotenvState.state.profileAtDotenvLoad = undefined;
    dotenvState.state.containerAtDotenvLoad = undefined;
    dotenvState.loadDotEnv.mockClear();
    maybeRunCliInContainerMock.mockClear();
  });

  afterEach(() => {
    if (originalProfile === undefined) {
      delete process.env.CRIXLY_PROFILE;
    } else {
      process.env.CRIXLY_PROFILE = originalProfile;
    }
    if (originalContainer === undefined) {
      delete process.env.CRIXLY_CONTAINER;
    } else {
      process.env.CRIXLY_CONTAINER = originalContainer;
    }
    if (originalStateDir === undefined) {
      delete process.env.CRIXLY_STATE_DIR;
    } else {
      process.env.CRIXLY_STATE_DIR = originalStateDir;
    }
    if (originalConfigPath === undefined) {
      delete process.env.CRIXLY_CONFIG_PATH;
    } else {
      process.env.CRIXLY_CONFIG_PATH = originalConfigPath;
    }
    if (originalGatewayPort === undefined) {
      delete process.env.CRIXLY_GATEWAY_PORT;
    } else {
      process.env.CRIXLY_GATEWAY_PORT = originalGatewayPort;
    }
    if (originalGatewayUrl === undefined) {
      delete process.env.CRIXLY_GATEWAY_URL;
    } else {
      process.env.CRIXLY_GATEWAY_URL = originalGatewayUrl;
    }
    if (originalGatewayToken === undefined) {
      delete process.env.CRIXLY_GATEWAY_TOKEN;
    } else {
      process.env.CRIXLY_GATEWAY_TOKEN = originalGatewayToken;
    }
    if (originalGatewayPassword === undefined) {
      delete process.env.CRIXLY_GATEWAY_PASSWORD;
    } else {
      process.env.CRIXLY_GATEWAY_PASSWORD = originalGatewayPassword;
    }
  });

  it("applies --profile before dotenv loading", async () => {
    await runCli(["node", "crixly", "--profile", "rawdog", "status"]);

    expect(dotenvState.loadDotEnv).toHaveBeenCalledOnce();
    expect(dotenvState.state.profileAtDotenvLoad).toBe("rawdog");
    expect(process.env.CRIXLY_PROFILE).toBe("rawdog");
  });

  it("rejects --container combined with --profile", async () => {
    await expect(
      runCli(["node", "crixly", "--container", "demo", "--profile", "rawdog", "status"]),
    ).rejects.toThrow("--container cannot be combined with --profile/--dev");

    expect(dotenvState.loadDotEnv).not.toHaveBeenCalled();
    expect(process.env.CRIXLY_PROFILE).toBe("rawdog");
  });

  it("rejects --container combined with interleaved --profile", async () => {
    await expect(
      runCli(["node", "crixly", "status", "--container", "demo", "--profile", "rawdog"]),
    ).rejects.toThrow("--container cannot be combined with --profile/--dev");
  });

  it("rejects --container combined with interleaved --dev", async () => {
    await expect(
      runCli(["node", "crixly", "status", "--container", "demo", "--dev"]),
    ).rejects.toThrow("--container cannot be combined with --profile/--dev");
  });

  it("does not let dotenv change container target resolution", async () => {
    dotenvState.loadDotEnv.mockImplementationOnce(() => {
      process.env.CRIXLY_CONTAINER = "demo";
      dotenvState.state.profileAtDotenvLoad = process.env.CRIXLY_PROFILE;
      dotenvState.state.containerAtDotenvLoad = process.env.CRIXLY_CONTAINER;
    });

    await runCli(["node", "crixly", "status"]);

    expect(dotenvState.loadDotEnv).toHaveBeenCalledOnce();
    expect(process.env.CRIXLY_CONTAINER).toBe("demo");
    expect(dotenvState.state.containerAtDotenvLoad).toBe("demo");
    expect(maybeRunCliInContainerMock).toHaveBeenCalledWith(["node", "crixly", "status"]);
    expect(maybeRunCliInContainerMock).toHaveReturnedWith({
      handled: false,
      argv: ["node", "crixly", "status"],
    });
  });

  it("allows container mode when CRIXLY_PROFILE is already set in env", async () => {
    process.env.CRIXLY_PROFILE = "work";

    await expect(
      runCli(["node", "crixly", "--container", "demo", "status"]),
    ).resolves.toBeUndefined();
  });

  it.each([
    ["CRIXLY_GATEWAY_PORT", "19001"],
    ["CRIXLY_GATEWAY_URL", "ws://127.0.0.1:18789"],
    ["CRIXLY_GATEWAY_TOKEN", "demo-token"],
    ["CRIXLY_GATEWAY_PASSWORD", "demo-password"],
  ])("allows container mode when %s is set in env", async (key, value) => {
    process.env[key] = value;

    await expect(
      runCli(["node", "crixly", "--container", "demo", "status"]),
    ).resolves.toBeUndefined();
  });

  it("allows container mode when only CRIXLY_STATE_DIR is set in env", async () => {
    process.env.CRIXLY_STATE_DIR = "/tmp/crixly-host-state";

    await expect(
      runCli(["node", "crixly", "--container", "demo", "status"]),
    ).resolves.toBeUndefined();
  });

  it("allows container mode when only CRIXLY_CONFIG_PATH is set in env", async () => {
    process.env.CRIXLY_CONFIG_PATH = "/tmp/crixly-host-state/crixly.json";

    await expect(
      runCli(["node", "crixly", "--container", "demo", "status"]),
    ).resolves.toBeUndefined();
  });
});
