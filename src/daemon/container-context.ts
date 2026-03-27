export function resolveDaemonContainerContext(
  env: Record<string, string | undefined> = process.env,
): string | null {
  return env.CRIXLY_CONTAINER_HINT?.trim() || env.CRIXLY_CONTAINER?.trim() || null;
}
