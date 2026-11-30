// Regression for late merges: provenance timestamps are not publication cursors.
// Uses a disposable Git repository; no network, offers, or production writes.
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createHash } from "node:crypto";

const digest = (text) => createHash("sha256").update(text).digest("hex");
const key = (item) => JSON.stringify([item.kind, item.id]);
const diff = (before, after) => {
  const old = new Map(before.map((item) => [key(item), item]));
  const current = new Set(after.map(key));
  return {
    fetch: after.filter((item) => old.get(key(item))?.sha256 !== item.sha256).map(key),
    remove: before.filter((item) => !current.has(key(item))).map(key),
  };
};

test("late merge can evade a timestamp cutoff but not snapshot digest comparison", (t) => {
  const repo = mkdtempSync(join(tmpdir(), "hummingbird-carry-sync-"));
  t.after(() => rmSync(repo, { recursive: true, force: true }));
  const git = (args, day) => {
    const env = { ...process.env };
    if (day) env.GIT_AUTHOR_DATE = env.GIT_COMMITTER_DATE = "2020-01-0" + day + "T12:00:00Z";
    return execFileSync("git", args, { cwd: repo, env, encoding: "utf8" }).trim();
  };
  const commit = (file, body, day) => {
    writeFileSync(join(repo, file), body);
    git(["add", file]);
    git(["commit", "-m", "change " + file], day);
  };
  const snapshot = () => ["A", "B"].map((id) => {
    const [source_commit, changed_at] = git(["log", "-1", "--format=%H%x09%cI", "--", id]).split("\t");
    return { kind: "document", id, source_commit, changed_at, sha256: digest(git(["show", "HEAD:" + id])) };
  });
  git(["init", "-b", "main"]);
  git(["config", "user.name", "Carry test"]);
  git(["config", "user.email", "carry@example.invalid"]);
  git(["config", "commit.gpgsign", "false"]);
  commit("A", "A original", 1);
  commit("B", "B original", 1);
  git(["checkout", "-b", "side"]);
  commit("A", "A revised", 2);
  git(["checkout", "main"]);
  commit("B", "B revised", 3);
  const before = snapshot();
  const cutoff = Math.max(...before.map((item) => Date.parse(item.changed_at)));
  git(["merge", "--no-ff", "side", "-m", "publish late change"], 4);
  const after = snapshot();

  assert.equal(Date.parse(after[0].changed_at), Date.parse("2020-01-02T12:00:00Z"));
  assert.ok(Date.parse(after[0].changed_at) < cutoff);
  assert.deepEqual(after.filter((item) => Date.parse(item.changed_at) > cutoff), []);
  assert.deepEqual(diff(before, after), { fetch: [key(after[0])], remove: [] });
  assert.notEqual(digest(JSON.stringify(before)), digest(JSON.stringify(after)));
});

test("snapshot comparison handles ties, additions, removals and metadata-only changes", () => {
  const a = { kind: "document", id: "A", changed_at: "2020-01-01T00:00:00Z", sha256: digest("old") };
  const b = { ...a, id: "B" };
  const c = { ...a, kind: "record", sha256: digest("new record") };
  const revised = { ...a, sha256: digest("new") };
  assert.deepEqual(diff([a, b], [revised, c]), { fetch: [key(revised), key(c)], remove: [key(b)] });
  assert.deepEqual(diff([a], [{ ...a, changed_at: "2020-01-02T00:00:00Z" }]), { fetch: [], remove: [] });
});
