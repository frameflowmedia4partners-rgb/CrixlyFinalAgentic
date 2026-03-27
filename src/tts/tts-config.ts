import type { CrixlyConfig } from "../config/config.js";
import type { TtsMode } from "../config/types.tts.js";
export { normalizeTtsAutoMode } from "./tts-auto-mode.js";

export function resolveConfiguredTtsMode(cfg: CrixlyConfig): TtsMode {
  return cfg.messages?.tts?.mode ?? "final";
}
