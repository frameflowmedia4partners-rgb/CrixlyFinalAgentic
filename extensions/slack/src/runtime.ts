import type { PluginRuntime } from "crixly/plugin-sdk/core";
import { createPluginRuntimeStore } from "crixly/plugin-sdk/runtime-store";

const { setRuntime: setSlackRuntime, getRuntime: getSlackRuntime } =
  createPluginRuntimeStore<PluginRuntime>("Slack runtime not initialized");
export { getSlackRuntime, setSlackRuntime };
