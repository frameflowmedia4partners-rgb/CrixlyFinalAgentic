export type MatrixManagedDeviceInfo = {
  deviceId: string;
  displayName: string | null;
  current: boolean;
};

export type MatrixDeviceHealthSummary = {
  currentDeviceId: string | null;
  staleCrixlyDevices: MatrixManagedDeviceInfo[];
  currentCrixlyDevices: MatrixManagedDeviceInfo[];
};

const CRIXLY_DEVICE_NAME_PREFIX = "Crixly ";

export function isCrixlyManagedMatrixDevice(displayName: string | null | undefined): boolean {
  return displayName?.startsWith(CRIXLY_DEVICE_NAME_PREFIX) === true;
}

export function summarizeMatrixDeviceHealth(
  devices: MatrixManagedDeviceInfo[],
): MatrixDeviceHealthSummary {
  const currentDeviceId = devices.find((device) => device.current)?.deviceId ?? null;
  const crixlyDevices = devices.filter((device) =>
    isCrixlyManagedMatrixDevice(device.displayName),
  );
  return {
    currentDeviceId,
    staleCrixlyDevices: crixlyDevices.filter((device) => !device.current),
    currentCrixlyDevices: crixlyDevices.filter((device) => device.current),
  };
}
