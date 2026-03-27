import type { CrixlyConfig } from "./config.js";

export function ensurePluginAllowlisted(cfg: CrixlyConfig, pluginId: string): CrixlyConfig {
  const allow = cfg.plugins?.allow;
  if (!Array.isArray(allow) || allow.includes(pluginId)) {
    return cfg;
  }
  return {
    ...cfg,
    plugins: {
      ...cfg.plugins,
      allow: [...allow, pluginId],
    },
  };
}
