import { describe, expect, it } from "vitest";
import { shortenText } from "./text-format.js";

describe("shortenText", () => {
  it("returns original text when it fits", () => {
    expect(shortenText("crixly", 16)).toBe("crixly");
  });

  it("truncates and appends ellipsis when over limit", () => {
    expect(shortenText("crixly-status-output", 10)).toBe("crixly-…");
  });

  it("counts multi-byte characters correctly", () => {
    expect(shortenText("hello🙂world", 7)).toBe("hello🙂…");
  });
});
