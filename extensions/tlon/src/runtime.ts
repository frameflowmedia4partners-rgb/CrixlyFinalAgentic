import type { PluginRuntime } from "crixly/plugin-sdk/plugin-runtime";
import { createPluginRuntimeStore } from "crixly/plugin-sdk/runtime-store";

const { setRuntime: setTlonRuntime, getRuntime: getTlonRuntime } =
  createPluginRuntimeStore<PluginRuntime>("Tlon runtime not initialized");
export { getTlonRuntime, setTlonRuntime };
