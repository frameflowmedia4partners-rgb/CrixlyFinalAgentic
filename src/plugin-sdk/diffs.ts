// Narrow plugin-sdk surface for the bundled diffs plugin.
// Keep this list additive and scoped to symbols used under extensions/diffs.

export { definePluginEntry } from "./plugin-entry.js";
export type { CrixlyConfig } from "../config/config.js";
export { resolvePreferredCrixlyTmpDir } from "../infra/tmp-crixly-dir.js";
export type {
  AnyAgentTool,
  CrixlyPluginApi,
  CrixlyPluginConfigSchema,
  CrixlyPluginToolContext,
  PluginLogger,
} from "../plugins/types.js";
