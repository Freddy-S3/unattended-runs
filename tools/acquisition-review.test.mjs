import assert from "node:assert/strict";
import { test } from "node:test";
import { buildReview } from "./acquisition-review.mjs";

const asOf = "2026-12-29";
const candidate = (id, changes = {}) => ({
  id,
  name: id,
  kind: "buyer",
  evidence: { url: "https://example.com/post", signal: "Test evidence", checkedOn: asOf },
  channel: "https://example.com/partners",
  channelStatus: "verified-for-purpose",
  draft: "Example draft for human review.",
  ...changes,
});

test("excludes prior contacts, opt-outs, stale evidence and unverified routes", () => {
  const stale = candidate("stale");
  stale.evidence.checkedOn = "2026-11-01";
  const report = buildReview({
    asOf,
    candidates: [
      candidate("prior"), candidate("opt-out"), stale,
      candidate("route", { channelStatus: "unverified" }), candidate("ready"),
    ],
    history: [{ id: "prior", status: "contacted" }, { id: "opt-out", status: "opted-out" }],
  });
  assert.deepEqual(report.review.map((entry) => [entry.id, entry.status]), [["ready", "needs-approval"]]);
  assert.deepEqual(report.held.map((entry) => entry.reason), [
    "opted-out", "contacted", "confirm-purpose-and-route", "recheck-source",
  ]);
  assert.ok(report.held.every((entry) => !Object.hasOwn(entry, "draft")));
});

test("caps a review batch and puts a verified referral first", () => {
  const candidates = ["a", "b", "c", "d", "e", "f"].map((id) => candidate(id));
  candidates.push(candidate("referral", { kind: "referral" }));
  const report = buildReview({ asOf, candidates, history: [] });
  assert.equal(report.status, "review-only");
  assert.deepEqual(report.review.map((entry) => entry.id), ["referral", "a", "b", "c", "d"]);
  assert.ok(report.held.every((entry) => entry.reason === "review-batch-limit"));
});

test("rejects duplicate IDs, missing history and unsafe routes", () => {
  const input = { asOf, candidates: [candidate("first")], history: [] };
  assert.throws(() => buildReview({ ...input, candidates: [...input.candidates, candidate("first")] }), /Duplicate/);
  assert.throws(() => buildReview({ ...input, history: undefined }), /history/);
  assert.throws(() => buildReview({
    ...input, candidates: [candidate("unsafe", { channel: "file:///tmp/contact" })],
  }), /Invalid public URL/);
});
