import { describe, expect, it } from "vitest";
import { formatBackupCreateSummary, type BackupCreateResult } from "./backup-create.js";

function makeResult(overrides: Partial<BackupCreateResult> = {}): BackupCreateResult {
  return {
    createdAt: "2026-01-01T00:00:00.000Z",
    archiveRoot: "crixly-backup-2026-01-01",
    archivePath: "/tmp/crixly-backup.tar.gz",
    dryRun: false,
    includeWorkspace: true,
    onlyConfig: false,
    verified: false,
    assets: [],
    skipped: [],
    ...overrides,
  };
}

describe("formatBackupCreateSummary", () => {
  it("formats created archives with included and skipped paths", () => {
    const lines = formatBackupCreateSummary(
      makeResult({
        verified: true,
        assets: [
          {
            kind: "state",
            sourcePath: "/state",
            archivePath: "archive/state",
            displayPath: "~/.crixly",
          },
        ],
        skipped: [
          {
            kind: "workspace",
            sourcePath: "/workspace",
            displayPath: "~/Projects/crixly",
            reason: "covered",
            coveredBy: "~/.crixly",
          },
        ],
      }),
    );

    expect(lines).toEqual([
      "Backup archive: /tmp/crixly-backup.tar.gz",
      "Included 1 path:",
      "- state: ~/.crixly",
      "Skipped 1 path:",
      "- workspace: ~/Projects/crixly (covered by ~/.crixly)",
      "Created /tmp/crixly-backup.tar.gz",
      "Archive verification: passed",
    ]);
  });

  it("formats dry runs and pluralized counts", () => {
    const lines = formatBackupCreateSummary(
      makeResult({
        dryRun: true,
        assets: [
          {
            kind: "config",
            sourcePath: "/config",
            archivePath: "archive/config",
            displayPath: "~/.crixly/config.json",
          },
          {
            kind: "credentials",
            sourcePath: "/oauth",
            archivePath: "archive/oauth",
            displayPath: "~/.crixly/oauth",
          },
        ],
      }),
    );

    expect(lines).toEqual([
      "Backup archive: /tmp/crixly-backup.tar.gz",
      "Included 2 paths:",
      "- config: ~/.crixly/config.json",
      "- credentials: ~/.crixly/oauth",
      "Dry run only; archive was not written.",
    ]);
  });
});
