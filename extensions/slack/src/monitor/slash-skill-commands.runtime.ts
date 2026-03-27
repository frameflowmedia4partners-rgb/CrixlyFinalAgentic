import { listSkillCommandsForAgents as listSkillCommandsForAgentsImpl } from "crixly/plugin-sdk/command-auth";

type ListSkillCommandsForAgents =
  typeof import("crixly/plugin-sdk/command-auth").listSkillCommandsForAgents;

export function listSkillCommandsForAgents(
  ...args: Parameters<ListSkillCommandsForAgents>
): ReturnType<ListSkillCommandsForAgents> {
  return listSkillCommandsForAgentsImpl(...args);
}
