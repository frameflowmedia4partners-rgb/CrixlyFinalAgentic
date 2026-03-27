import { describe, expect, it } from "vitest";
import {
  ensureCrixlyExecMarkerOnProcess,
  markCrixlyExecEnv,
  CRIXLY_CLI_ENV_VALUE,
  CRIXLY_CLI_ENV_VAR,
} from "./crixly-exec-env.js";

describe("markCrixlyExecEnv", () => {
  it("returns a cloned env object with the exec marker set", () => {
    const env = { PATH: "/usr/bin", CRIXLY_CLI: "0" };
    const marked = markCrixlyExecEnv(env);

    expect(marked).toEqual({
      PATH: "/usr/bin",
      CRIXLY_CLI: CRIXLY_CLI_ENV_VALUE,
    });
    expect(marked).not.toBe(env);
    expect(env.CRIXLY_CLI).toBe("0");
  });
});

describe("ensureCrixlyExecMarkerOnProcess", () => {
  it("mutates and returns the provided process env", () => {
    const env: NodeJS.ProcessEnv = { PATH: "/usr/bin" };

    expect(ensureCrixlyExecMarkerOnProcess(env)).toBe(env);
    expect(env[CRIXLY_CLI_ENV_VAR]).toBe(CRIXLY_CLI_ENV_VALUE);
  });

  it("defaults to mutating process.env when no env object is provided", () => {
    const previous = process.env[CRIXLY_CLI_ENV_VAR];
    delete process.env[CRIXLY_CLI_ENV_VAR];

    try {
      expect(ensureCrixlyExecMarkerOnProcess()).toBe(process.env);
      expect(process.env[CRIXLY_CLI_ENV_VAR]).toBe(CRIXLY_CLI_ENV_VALUE);
    } finally {
      if (previous === undefined) {
        delete process.env[CRIXLY_CLI_ENV_VAR];
      } else {
        process.env[CRIXLY_CLI_ENV_VAR] = previous;
      }
    }
  });
});
