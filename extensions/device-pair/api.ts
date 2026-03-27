export {
  approveDevicePairing,
  clearDeviceBootstrapTokens,
  issueDeviceBootstrapToken,
  PAIRING_SETUP_BOOTSTRAP_PROFILE,
  listDevicePairing,
  revokeDeviceBootstrapToken,
  type DeviceBootstrapProfile,
} from "crixly/plugin-sdk/device-bootstrap";
export { definePluginEntry, type CrixlyPluginApi } from "crixly/plugin-sdk/plugin-entry";
export {
  resolveGatewayBindUrl,
  resolveGatewayPort,
  resolveTailnetHostWithRunner,
} from "crixly/plugin-sdk/core";
export {
  resolvePreferredCrixlyTmpDir,
  runPluginCommandWithTimeout,
} from "crixly/plugin-sdk/sandbox";
export { renderQrPngBase64 } from "./qr-image.js";
