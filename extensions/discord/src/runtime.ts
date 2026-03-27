import type { PluginRuntime } from "crixly/plugin-sdk/core";
import { createPluginRuntimeStore } from "crixly/plugin-sdk/runtime-store";

const { setRuntime: setDiscordRuntime, getRuntime: getDiscordRuntime } =
  createPluginRuntimeStore<PluginRuntime>("Discord runtime not initialized");
export { getDiscordRuntime, setDiscordRuntime };
