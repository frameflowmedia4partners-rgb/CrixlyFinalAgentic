import { getRuntimeConfigSnapshot, type CrixlyConfig } from "../../config/config.js";

export function resolveSkillRuntimeConfig(config?: CrixlyConfig): CrixlyConfig | undefined {
  return getRuntimeConfigSnapshot() ?? config;
}
