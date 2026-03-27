import { loadGeneratedBundledPluginEntries } from "../generated/bundled-plugin-entries.generated.js";
import type { CrixlyPluginDefinition } from "./types.js";

type BundledRegistrablePlugin = CrixlyPluginDefinition & {
  id: string;
  register: NonNullable<CrixlyPluginDefinition["register"]>;
};

export const BUNDLED_PLUGIN_ENTRIES =
  (await loadGeneratedBundledPluginEntries()) as unknown as readonly BundledRegistrablePlugin[];
