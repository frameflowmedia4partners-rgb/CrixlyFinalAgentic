import { afterEach, describe, expect, it, vi } from "vitest";

type LoggerModule = typeof import("./logger.js");

const originalGetBuiltinModule = (
  process as NodeJS.Process & { getBuiltinModule?: (id: string) => unknown }
).getBuiltinModule;

async function importBrowserSafeLogger(params?: {
  resolvePreferredCrixlyTmpDir?: ReturnType<typeof vi.fn>;
}): Promise<{
  module: LoggerModule;
  resolvePreferredCrixlyTmpDir: ReturnType<typeof vi.fn>;
}> {
  vi.resetModules();
  const resolvePreferredCrixlyTmpDir =
    params?.resolvePreferredCrixlyTmpDir ??
    vi.fn(() => {
      throw new Error("resolvePreferredCrixlyTmpDir should not run during browser-safe import");
    });

  vi.doMock("../infra/tmp-crixly-dir.js", async () => {
    const actual = await vi.importActual<typeof import("../infra/tmp-crixly-dir.js")>(
      "../infra/tmp-crixly-dir.js",
    );
    return {
      ...actual,
      resolvePreferredCrixlyTmpDir,
    };
  });

  Object.defineProperty(process, "getBuiltinModule", {
    configurable: true,
    value: undefined,
  });

  const module = await import("./logger.js");
  return { module, resolvePreferredCrixlyTmpDir };
}

describe("logging/logger browser-safe import", () => {
  afterEach(() => {
    vi.resetModules();
    vi.doUnmock("../infra/tmp-crixly-dir.js");
    Object.defineProperty(process, "getBuiltinModule", {
      configurable: true,
      value: originalGetBuiltinModule,
    });
  });

  it("does not resolve the preferred temp dir at import time when node fs is unavailable", async () => {
    const { module, resolvePreferredCrixlyTmpDir } = await importBrowserSafeLogger();

    expect(resolvePreferredCrixlyTmpDir).not.toHaveBeenCalled();
    expect(module.DEFAULT_LOG_DIR).toBe("/tmp/crixly");
    expect(module.DEFAULT_LOG_FILE).toBe("/tmp/crixly/crixly.log");
  });

  it("disables file logging when imported in a browser-like environment", async () => {
    const { module, resolvePreferredCrixlyTmpDir } = await importBrowserSafeLogger();

    expect(module.getResolvedLoggerSettings()).toMatchObject({
      level: "silent",
      file: "/tmp/crixly/crixly.log",
    });
    expect(module.isFileLogLevelEnabled("info")).toBe(false);
    expect(() => module.getLogger().info("browser-safe")).not.toThrow();
    expect(resolvePreferredCrixlyTmpDir).not.toHaveBeenCalled();
  });
});
