import type { CrixlyConfig } from "../../config/types.js";

export type DirectoryConfigParams = {
  cfg: CrixlyConfig;
  accountId?: string | null;
  query?: string | null;
  limit?: number | null;
};
