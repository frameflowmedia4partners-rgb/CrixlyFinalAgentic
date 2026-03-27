import {
  buildChannelConfigSchema,
  GoogleChatConfigSchema,
} from "crixly/plugin-sdk/channel-config-schema";

export const GoogleChatChannelConfigSchema = buildChannelConfigSchema(GoogleChatConfigSchema);
