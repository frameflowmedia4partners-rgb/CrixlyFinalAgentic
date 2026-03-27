import { describe, expect, it } from "vitest";
import { resolveIrcInboundTarget } from "./monitor.js";

describe("irc monitor inbound target", () => {
  it("keeps channel target for group messages", () => {
    expect(
      resolveIrcInboundTarget({
        target: "#crixly",
        senderNick: "alice",
      }),
    ).toEqual({
      isGroup: true,
      target: "#crixly",
      rawTarget: "#crixly",
    });
  });

  it("maps DM target to sender nick and preserves raw target", () => {
    expect(
      resolveIrcInboundTarget({
        target: "crixly-bot",
        senderNick: "alice",
      }),
    ).toEqual({
      isGroup: false,
      target: "alice",
      rawTarget: "crixly-bot",
    });
  });

  it("falls back to raw target when sender nick is empty", () => {
    expect(
      resolveIrcInboundTarget({
        target: "crixly-bot",
        senderNick: " ",
      }),
    ).toEqual({
      isGroup: false,
      target: "crixly-bot",
      rawTarget: "crixly-bot",
    });
  });
});
