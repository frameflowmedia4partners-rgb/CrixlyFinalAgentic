import path from "node:path";
import { describe, expect, it } from "vitest";
import { formatCliCommand } from "./command-format.js";
import { applyCliProfileEnv, parseCliProfileArgs } from "./profile.js";

describe("parseCliProfileArgs", () => {
  it("leaves gateway --dev for subcommands", () => {
    const res = parseCliProfileArgs([
      "node",
      "crixly",
      "gateway",
      "--dev",
      "--allow-unconfigured",
    ]);
    if (!res.ok) {
      throw new Error(res.error);
    }
    expect(res.profile).toBeNull();
    expect(res.argv).toEqual(["node", "crixly", "gateway", "--dev", "--allow-unconfigured"]);
  });

  it("leaves gateway --dev for subcommands after leading root options", () => {
    const res = parseCliProfileArgs([
      "node",
      "crixly",
      "--no-color",
      "gateway",
      "--dev",
      "--allow-unconfigured",
    ]);
    if (!res.ok) {
      throw new Error(res.error);
    }
    expect(res.profile).toBeNull();
    expect(res.argv).toEqual([
      "node",
      "crixly",
      "--no-color",
      "gateway",
      "--dev",
      "--allow-unconfigured",
    ]);
  });

  it("still accepts global --dev before subcommand", () => {
    const res = parseCliProfileArgs(["node", "crixly", "--dev", "gateway"]);
    if (!res.ok) {
      throw new Error(res.error);
    }
    expect(res.profile).toBe("dev");
    expect(res.argv).toEqual(["node", "crixly", "gateway"]);
  });

  it("parses --profile value and strips it", () => {
    const res = parseCliProfileArgs(["node", "crixly", "--profile", "work", "status"]);
    if (!res.ok) {
      throw new Error(res.error);
    }
    expect(res.profile).toBe("work");
    expect(res.argv).toEqual(["node", "crixly", "status"]);
  });

  it("parses interleaved --profile after the command token", () => {
    const res = parseCliProfileArgs(["node", "crixly", "status", "--profile", "work", "--deep"]);
    if (!res.ok) {
      throw new Error(res.error);
    }
    expect(res.profile).toBe("work");
    expect(res.argv).toEqual(["node", "crixly", "status", "--deep"]);
  });

  it("parses interleaved --dev after the command token", () => {
    const res = parseCliProfileArgs(["node", "crixly", "status", "--dev"]);
    if (!res.ok) {
      throw new Error(res.error);
    }
    expect(res.profile).toBe("dev");
    expect(res.argv).toEqual(["node", "crixly", "status"]);
  });

  it("rejects missing profile value", () => {
    const res = parseCliProfileArgs(["node", "crixly", "--profile"]);
    expect(res.ok).toBe(false);
  });

  it.each([
    ["--dev first", ["node", "crixly", "--dev", "--profile", "work", "status"]],
    ["--profile first", ["node", "crixly", "--profile", "work", "--dev", "status"]],
    ["interleaved after command", ["node", "crixly", "status", "--profile", "work", "--dev"]],
  ])("rejects combining --dev with --profile (%s)", (_name, argv) => {
    const res = parseCliProfileArgs(argv);
    expect(res.ok).toBe(false);
  });
});

describe("applyCliProfileEnv", () => {
  it("fills env defaults for dev profile", () => {
    const env: Record<string, string | undefined> = {};
    applyCliProfileEnv({
      profile: "dev",
      env,
      homedir: () => "/home/peter",
    });
    const expectedStateDir = path.join(path.resolve("/home/peter"), ".crixly-dev");
    expect(env.CRIXLY_PROFILE).toBe("dev");
    expect(env.CRIXLY_STATE_DIR).toBe(expectedStateDir);
    expect(env.CRIXLY_CONFIG_PATH).toBe(path.join(expectedStateDir, "crixly.json"));
    expect(env.CRIXLY_GATEWAY_PORT).toBe("19001");
  });

  it("does not override explicit env values", () => {
    const env: Record<string, string | undefined> = {
      CRIXLY_STATE_DIR: "/custom",
      CRIXLY_GATEWAY_PORT: "19099",
    };
    applyCliProfileEnv({
      profile: "dev",
      env,
      homedir: () => "/home/peter",
    });
    expect(env.CRIXLY_STATE_DIR).toBe("/custom");
    expect(env.CRIXLY_GATEWAY_PORT).toBe("19099");
    expect(env.CRIXLY_CONFIG_PATH).toBe(path.join("/custom", "crixly.json"));
  });

  it("uses CRIXLY_HOME when deriving profile state dir", () => {
    const env: Record<string, string | undefined> = {
      CRIXLY_HOME: "/srv/crixly-home",
      HOME: "/home/other",
    };
    applyCliProfileEnv({
      profile: "work",
      env,
      homedir: () => "/home/fallback",
    });

    const resolvedHome = path.resolve("/srv/crixly-home");
    expect(env.CRIXLY_STATE_DIR).toBe(path.join(resolvedHome, ".crixly-work"));
    expect(env.CRIXLY_CONFIG_PATH).toBe(
      path.join(resolvedHome, ".crixly-work", "crixly.json"),
    );
  });
});

describe("formatCliCommand", () => {
  it.each([
    {
      name: "no profile is set",
      cmd: "crixly doctor --fix",
      env: {},
      expected: "crixly doctor --fix",
    },
    {
      name: "profile is default",
      cmd: "crixly doctor --fix",
      env: { CRIXLY_PROFILE: "default" },
      expected: "crixly doctor --fix",
    },
    {
      name: "profile is Default (case-insensitive)",
      cmd: "crixly doctor --fix",
      env: { CRIXLY_PROFILE: "Default" },
      expected: "crixly doctor --fix",
    },
    {
      name: "profile is invalid",
      cmd: "crixly doctor --fix",
      env: { CRIXLY_PROFILE: "bad profile" },
      expected: "crixly doctor --fix",
    },
    {
      name: "--profile is already present",
      cmd: "crixly --profile work doctor --fix",
      env: { CRIXLY_PROFILE: "work" },
      expected: "crixly --profile work doctor --fix",
    },
    {
      name: "--dev is already present",
      cmd: "crixly --dev doctor",
      env: { CRIXLY_PROFILE: "dev" },
      expected: "crixly --dev doctor",
    },
  ])("returns command unchanged when $name", ({ cmd, env, expected }) => {
    expect(formatCliCommand(cmd, env)).toBe(expected);
  });

  it("inserts --profile flag when profile is set", () => {
    expect(formatCliCommand("crixly doctor --fix", { CRIXLY_PROFILE: "work" })).toBe(
      "crixly --profile work doctor --fix",
    );
  });

  it("trims whitespace from profile", () => {
    expect(formatCliCommand("crixly doctor --fix", { CRIXLY_PROFILE: "  jbcrixly  " })).toBe(
      "crixly --profile jbcrixly doctor --fix",
    );
  });

  it("handles command with no args after crixly", () => {
    expect(formatCliCommand("crixly", { CRIXLY_PROFILE: "test" })).toBe(
      "crixly --profile test",
    );
  });

  it("handles pnpm wrapper", () => {
    expect(formatCliCommand("pnpm crixly doctor", { CRIXLY_PROFILE: "work" })).toBe(
      "pnpm crixly --profile work doctor",
    );
  });

  it("inserts --container when a container hint is set", () => {
    expect(
      formatCliCommand("crixly gateway status --deep", { CRIXLY_CONTAINER_HINT: "demo" }),
    ).toBe("crixly --container demo gateway status --deep");
  });

  it("preserves both --container and --profile hints", () => {
    expect(
      formatCliCommand("crixly doctor", {
        CRIXLY_CONTAINER_HINT: "demo",
        CRIXLY_PROFILE: "work",
      }),
    ).toBe("crixly --container demo doctor");
  });

  it("does not prepend --container for update commands", () => {
    expect(formatCliCommand("crixly update", { CRIXLY_CONTAINER_HINT: "demo" })).toBe(
      "crixly update",
    );
    expect(
      formatCliCommand("pnpm crixly update --channel beta", { CRIXLY_CONTAINER_HINT: "demo" }),
    ).toBe("pnpm crixly update --channel beta");
  });
});
