import type { PluginRuntime } from "crixly/plugin-sdk/core";
import { createPluginRuntimeStore } from "crixly/plugin-sdk/runtime-store";

const { setRuntime: setSignalRuntime, getRuntime: getSignalRuntime } =
  createPluginRuntimeStore<PluginRuntime>("Signal runtime not initialized");
export { getSignalRuntime, setSignalRuntime };
