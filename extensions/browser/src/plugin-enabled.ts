import type { CrixlyConfig } from "crixly/plugin-sdk/browser-support";
import {
  normalizePluginsConfig,
  resolveEffectiveEnableState,
} from "crixly/plugin-sdk/browser-support";

export function isDefaultBrowserPluginEnabled(cfg: CrixlyConfig): boolean {
  return resolveEffectiveEnableState({
    id: "browser",
    origin: "bundled",
    config: normalizePluginsConfig(cfg.plugins),
    rootConfig: cfg,
    enabledByDefault: true,
  }).enabled;
}
