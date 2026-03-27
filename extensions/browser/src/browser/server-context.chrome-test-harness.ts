import { vi } from "vitest";
import { installChromeUserDataDirHooks } from "./chrome-user-data-dir.test-harness.js";

const chromeUserDataDir = { dir: "/tmp/crixly" };
installChromeUserDataDirHooks(chromeUserDataDir);

vi.mock("./chrome.js", () => ({
  isChromeCdpReady: vi.fn(async () => true),
  isChromeReachable: vi.fn(async () => true),
  launchCrixlyChrome: vi.fn(async () => {
    throw new Error("unexpected launch");
  }),
  resolveCrixlyUserDataDir: vi.fn(() => chromeUserDataDir.dir),
  stopCrixlyChrome: vi.fn(async () => {}),
}));
