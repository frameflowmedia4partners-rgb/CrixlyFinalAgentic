import type { CrixlyConfig } from "../config/config.js";
import { loadCrixlyPlugins } from "./loader.js";
import { getMemoryRuntime } from "./memory-state.js";

function ensureMemoryRuntime(cfg?: CrixlyConfig) {
  const current = getMemoryRuntime();
  if (current || !cfg) {
    return current;
  }
  loadCrixlyPlugins({ config: cfg });
  return getMemoryRuntime();
}

export async function getActiveMemorySearchManager(params: {
  cfg: CrixlyConfig;
  agentId: string;
  purpose?: "default" | "status";
}) {
  const runtime = ensureMemoryRuntime(params.cfg);
  if (!runtime) {
    return { manager: null, error: "memory plugin unavailable" };
  }
  return await runtime.getMemorySearchManager(params);
}

export function resolveActiveMemoryBackendConfig(params: { cfg: CrixlyConfig; agentId: string }) {
  return ensureMemoryRuntime(params.cfg)?.resolveMemoryBackendConfig(params) ?? null;
}

export async function closeActiveMemorySearchManagers(cfg?: CrixlyConfig): Promise<void> {
  const runtime = ensureMemoryRuntime(cfg);
  await runtime?.closeAllMemorySearchManagers?.();
}
