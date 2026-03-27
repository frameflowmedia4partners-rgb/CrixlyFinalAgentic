import { resolveChannelGroupRequireMention } from "crixly/plugin-sdk/channel-policy";
import type { CrixlyConfig } from "crixly/plugin-sdk/core";

type GoogleChatGroupContext = {
  cfg: CrixlyConfig;
  accountId?: string | null;
  groupId?: string | null;
};

export function resolveGoogleChatGroupRequireMention(params: GoogleChatGroupContext): boolean {
  return resolveChannelGroupRequireMention({
    cfg: params.cfg,
    channel: "googlechat",
    groupId: params.groupId,
    accountId: params.accountId,
  });
}
