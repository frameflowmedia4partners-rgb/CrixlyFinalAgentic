export const CRIXLY_CLI_ENV_VAR = "CRIXLY_CLI";
export const CRIXLY_CLI_ENV_VALUE = "1";

export function markCrixlyExecEnv<T extends Record<string, string | undefined>>(env: T): T {
  return {
    ...env,
    [CRIXLY_CLI_ENV_VAR]: CRIXLY_CLI_ENV_VALUE,
  };
}

export function ensureCrixlyExecMarkerOnProcess(
  env: NodeJS.ProcessEnv = process.env,
): NodeJS.ProcessEnv {
  env[CRIXLY_CLI_ENV_VAR] = CRIXLY_CLI_ENV_VALUE;
  return env;
}
