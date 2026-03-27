import { describe, expect, it } from "vitest";
import {
  buildParseArgv,
  getFlagValue,
  getCommandPath,
  getCommandPositionalsWithRootOptions,
  getCommandPathWithRootOptions,
  getPrimaryCommand,
  getPositiveIntFlagValue,
  getVerboseFlag,
  hasHelpOrVersion,
  hasFlag,
  isRootHelpInvocation,
  isRootVersionInvocation,
  shouldMigrateState,
  shouldMigrateStateFromPath,
} from "./argv.js";

describe("argv helpers", () => {
  it.each([
    {
      name: "help flag",
      argv: ["node", "crixly", "--help"],
      expected: true,
    },
    {
      name: "version flag",
      argv: ["node", "crixly", "-V"],
      expected: true,
    },
    {
      name: "normal command",
      argv: ["node", "crixly", "status"],
      expected: false,
    },
    {
      name: "root -v alias",
      argv: ["node", "crixly", "-v"],
      expected: true,
    },
    {
      name: "root -v alias with profile",
      argv: ["node", "crixly", "--profile", "work", "-v"],
      expected: true,
    },
    {
      name: "root -v alias with log-level",
      argv: ["node", "crixly", "--log-level", "debug", "-v"],
      expected: true,
    },
    {
      name: "subcommand -v should not be treated as version",
      argv: ["node", "crixly", "acp", "-v"],
      expected: false,
    },
    {
      name: "root -v alias with equals profile",
      argv: ["node", "crixly", "--profile=work", "-v"],
      expected: true,
    },
    {
      name: "subcommand path after global root flags should not be treated as version",
      argv: ["node", "crixly", "--dev", "skills", "list", "-v"],
      expected: false,
    },
  ])("detects help/version flags: $name", ({ argv, expected }) => {
    expect(hasHelpOrVersion(argv)).toBe(expected);
  });

  it.each([
    {
      name: "root --version",
      argv: ["node", "crixly", "--version"],
      expected: true,
    },
    {
      name: "root -V",
      argv: ["node", "crixly", "-V"],
      expected: true,
    },
    {
      name: "root -v alias with profile",
      argv: ["node", "crixly", "--profile", "work", "-v"],
      expected: true,
    },
    {
      name: "subcommand version flag",
      argv: ["node", "crixly", "status", "--version"],
      expected: false,
    },
    {
      name: "unknown root flag with version",
      argv: ["node", "crixly", "--unknown", "--version"],
      expected: false,
    },
  ])("detects root-only version invocations: $name", ({ argv, expected }) => {
    expect(isRootVersionInvocation(argv)).toBe(expected);
  });

  it.each([
    {
      name: "root --help",
      argv: ["node", "crixly", "--help"],
      expected: true,
    },
    {
      name: "root -h",
      argv: ["node", "crixly", "-h"],
      expected: true,
    },
    {
      name: "root --help with profile",
      argv: ["node", "crixly", "--profile", "work", "--help"],
      expected: true,
    },
    {
      name: "subcommand --help",
      argv: ["node", "crixly", "status", "--help"],
      expected: false,
    },
    {
      name: "help before subcommand token",
      argv: ["node", "crixly", "--help", "status"],
      expected: false,
    },
    {
      name: "help after -- terminator",
      argv: ["node", "crixly", "nodes", "run", "--", "git", "--help"],
      expected: false,
    },
    {
      name: "unknown root flag before help",
      argv: ["node", "crixly", "--unknown", "--help"],
      expected: false,
    },
    {
      name: "unknown root flag after help",
      argv: ["node", "crixly", "--help", "--unknown"],
      expected: false,
    },
  ])("detects root-only help invocations: $name", ({ argv, expected }) => {
    expect(isRootHelpInvocation(argv)).toBe(expected);
  });

  it.each([
    {
      name: "single command with trailing flag",
      argv: ["node", "crixly", "status", "--json"],
      expected: ["status"],
    },
    {
      name: "two-part command",
      argv: ["node", "crixly", "agents", "list"],
      expected: ["agents", "list"],
    },
    {
      name: "terminator cuts parsing",
      argv: ["node", "crixly", "status", "--", "ignored"],
      expected: ["status"],
    },
  ])("extracts command path: $name", ({ argv, expected }) => {
    expect(getCommandPath(argv, 2)).toEqual(expected);
  });

  it("extracts command path while skipping known root option values", () => {
    expect(
      getCommandPathWithRootOptions(
        [
          "node",
          "crixly",
          "--profile",
          "work",
          "--container",
          "demo",
          "--no-color",
          "config",
          "validate",
        ],
        2,
      ),
    ).toEqual(["config", "validate"]);
  });

  it("extracts routed config get positionals with interleaved root options", () => {
    expect(
      getCommandPositionalsWithRootOptions(
        ["node", "crixly", "config", "get", "--log-level", "debug", "update.channel", "--json"],
        {
          commandPath: ["config", "get"],
          booleanFlags: ["--json"],
        },
      ),
    ).toEqual(["update.channel"]);
  });

  it("extracts routed config unset positionals with interleaved root options", () => {
    expect(
      getCommandPositionalsWithRootOptions(
        ["node", "crixly", "config", "unset", "--profile", "work", "update.channel"],
        {
          commandPath: ["config", "unset"],
        },
      ),
    ).toEqual(["update.channel"]);
  });

  it("returns null when routed command sees unknown options", () => {
    expect(
      getCommandPositionalsWithRootOptions(
        ["node", "crixly", "config", "get", "--mystery", "value", "update.channel"],
        {
          commandPath: ["config", "get"],
          booleanFlags: ["--json"],
        },
      ),
    ).toBeNull();
  });

  it.each([
    {
      name: "returns first command token",
      argv: ["node", "crixly", "agents", "list"],
      expected: "agents",
    },
    {
      name: "returns null when no command exists",
      argv: ["node", "crixly"],
      expected: null,
    },
    {
      name: "skips known root option values",
      argv: ["node", "crixly", "--log-level", "debug", "status"],
      expected: "status",
    },
  ])("returns primary command: $name", ({ argv, expected }) => {
    expect(getPrimaryCommand(argv)).toBe(expected);
  });

  it.each([
    {
      name: "detects flag before terminator",
      argv: ["node", "crixly", "status", "--json"],
      flag: "--json",
      expected: true,
    },
    {
      name: "ignores flag after terminator",
      argv: ["node", "crixly", "--", "--json"],
      flag: "--json",
      expected: false,
    },
  ])("parses boolean flags: $name", ({ argv, flag, expected }) => {
    expect(hasFlag(argv, flag)).toBe(expected);
  });

  it.each([
    {
      name: "value in next token",
      argv: ["node", "crixly", "status", "--timeout", "5000"],
      expected: "5000",
    },
    {
      name: "value in equals form",
      argv: ["node", "crixly", "status", "--timeout=2500"],
      expected: "2500",
    },
    {
      name: "missing value",
      argv: ["node", "crixly", "status", "--timeout"],
      expected: null,
    },
    {
      name: "next token is another flag",
      argv: ["node", "crixly", "status", "--timeout", "--json"],
      expected: null,
    },
    {
      name: "flag appears after terminator",
      argv: ["node", "crixly", "--", "--timeout=99"],
      expected: undefined,
    },
  ])("extracts flag values: $name", ({ argv, expected }) => {
    expect(getFlagValue(argv, "--timeout")).toBe(expected);
  });

  it("parses verbose flags", () => {
    expect(getVerboseFlag(["node", "crixly", "status", "--verbose"])).toBe(true);
    expect(getVerboseFlag(["node", "crixly", "status", "--debug"])).toBe(false);
    expect(getVerboseFlag(["node", "crixly", "status", "--debug"], { includeDebug: true })).toBe(
      true,
    );
  });

  it.each([
    {
      name: "missing flag",
      argv: ["node", "crixly", "status"],
      expected: undefined,
    },
    {
      name: "missing value",
      argv: ["node", "crixly", "status", "--timeout"],
      expected: null,
    },
    {
      name: "valid positive integer",
      argv: ["node", "crixly", "status", "--timeout", "5000"],
      expected: 5000,
    },
    {
      name: "invalid integer",
      argv: ["node", "crixly", "status", "--timeout", "nope"],
      expected: undefined,
    },
  ])("parses positive integer flag values: $name", ({ argv, expected }) => {
    expect(getPositiveIntFlagValue(argv, "--timeout")).toBe(expected);
  });

  it("builds parse argv from raw args", () => {
    const cases = [
      {
        rawArgs: ["node", "crixly", "status"],
        expected: ["node", "crixly", "status"],
      },
      {
        rawArgs: ["node-22", "crixly", "status"],
        expected: ["node-22", "crixly", "status"],
      },
      {
        rawArgs: ["node-22.2.0.exe", "crixly", "status"],
        expected: ["node-22.2.0.exe", "crixly", "status"],
      },
      {
        rawArgs: ["node-22.2", "crixly", "status"],
        expected: ["node-22.2", "crixly", "status"],
      },
      {
        rawArgs: ["node-22.2.exe", "crixly", "status"],
        expected: ["node-22.2.exe", "crixly", "status"],
      },
      {
        rawArgs: ["/usr/bin/node-22.2.0", "crixly", "status"],
        expected: ["/usr/bin/node-22.2.0", "crixly", "status"],
      },
      {
        rawArgs: ["node24", "crixly", "status"],
        expected: ["node24", "crixly", "status"],
      },
      {
        rawArgs: ["/usr/bin/node24", "crixly", "status"],
        expected: ["/usr/bin/node24", "crixly", "status"],
      },
      {
        rawArgs: ["node24.exe", "crixly", "status"],
        expected: ["node24.exe", "crixly", "status"],
      },
      {
        rawArgs: ["nodejs", "crixly", "status"],
        expected: ["nodejs", "crixly", "status"],
      },
      {
        rawArgs: ["node-dev", "crixly", "status"],
        expected: ["node", "crixly", "node-dev", "crixly", "status"],
      },
      {
        rawArgs: ["crixly", "status"],
        expected: ["node", "crixly", "status"],
      },
      {
        rawArgs: ["bun", "src/entry.ts", "status"],
        expected: ["bun", "src/entry.ts", "status"],
      },
    ] as const;

    for (const testCase of cases) {
      const parsed = buildParseArgv({
        programName: "crixly",
        rawArgs: [...testCase.rawArgs],
      });
      expect(parsed).toEqual([...testCase.expected]);
    }
  });

  it("builds parse argv from fallback args", () => {
    const fallbackArgv = buildParseArgv({
      programName: "crixly",
      fallbackArgv: ["status"],
    });
    expect(fallbackArgv).toEqual(["node", "crixly", "status"]);
  });

  it("decides when to migrate state", () => {
    const nonMutatingArgv = [
      ["node", "crixly", "status"],
      ["node", "crixly", "health"],
      ["node", "crixly", "sessions"],
      ["node", "crixly", "config", "get", "update"],
      ["node", "crixly", "config", "unset", "update"],
      ["node", "crixly", "models", "list"],
      ["node", "crixly", "models", "status"],
      ["node", "crixly", "update", "status", "--json"],
      ["node", "crixly", "agent", "--message", "hi"],
    ] as const;
    const mutatingArgv = [
      ["node", "crixly", "agents", "list"],
      ["node", "crixly", "message", "send"],
    ] as const;

    for (const argv of nonMutatingArgv) {
      expect(shouldMigrateState([...argv])).toBe(false);
    }
    for (const argv of mutatingArgv) {
      expect(shouldMigrateState([...argv])).toBe(true);
    }
  });

  it.each([
    { path: ["status"], expected: false },
    { path: ["update", "status"], expected: false },
    { path: ["config", "get"], expected: false },
    { path: ["models", "status"], expected: false },
    { path: ["agents", "list"], expected: true },
  ])("reuses command path for migrate state decisions: $path", ({ path, expected }) => {
    expect(shouldMigrateStateFromPath(path)).toBe(expected);
  });
});
