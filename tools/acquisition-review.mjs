import { readFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";

const dayMs = 86_400_000;
const reviewLimit = 5;
const evidenceAgeDays = 30;
const kinds = new Set(["buyer", "referral", "community"]);
const ranks = { referral: 0, buyer: 1, community: 2 };
const historyStatuses = new Set(["contacted", "declined", "opted-out", "paid"]);

function day(value) {
  const time = Date.parse(value);
  if (!Number.isFinite(time) || new Date(time).toISOString().slice(0, 10) !== value) {
    throw new Error("Dates must use YYYY-MM-DD.");
  }
  return time;
}

function key(value) {
  if (typeof value !== "string" || !/^[a-z0-9]+(?:[.-][a-z0-9]+)*$/.test(value)) {
    throw new Error("Each organization needs a stable lowercase ID.");
  }
  return value;
}

function required(value, field) {
  if (typeof value !== "string" || !value.trim()) throw new Error(`Missing ${field}.`);
  return value.trim();
}

function publicUrl(value, field) {
  const url = new URL(required(value, field));
  if (!["https:", "http:"].includes(url.protocol) || url.username || url.password) {
    throw new Error(`Invalid public URL for ${field}.`);
  }
  return url.href;
}

export function buildReview({ asOf, candidates, history }) {
  const today = day(asOf);
  if (!Array.isArray(candidates) || !Array.isArray(history)) {
    throw new Error("Supply candidates and the prior-contact history, even when empty.");
  }
  const prior = new Map();
  for (const entry of history) {
    const id = key(entry.id);
    if (!historyStatuses.has(entry.status)) throw new Error("Unknown prior disposition.");
    if (!prior.has(id) || entry.status === "opted-out") prior.set(id, entry.status);
  }
  const seen = new Set();
  const ready = [];
  const held = [];

  for (const candidate of candidates) {
    const id = key(candidate.id);
    if (seen.has(id)) throw new Error(`Duplicate candidate ID: ${id}.`);
    seen.add(id);
    const name = required(candidate.name, "organization name");
    if (!kinds.has(candidate.kind)) throw new Error("Unknown candidate kind.");

    const source = publicUrl(candidate.evidence?.url, "evidence");
    const signal = required(candidate.evidence?.signal, "evidence signal");
    const age = (today - day(candidate.evidence.checkedOn)) / dayMs;
    if (age < 0) throw new Error(`Future evidence date for ${id}.`);
    const base = { id, name, kind: candidate.kind, source, signal };

    if (prior.has(id) || age > evidenceAgeDays || candidate.channelStatus !== "verified-for-purpose") {
      const reason = prior.get(id) ??
        (age > evidenceAgeDays ? "recheck-source" : "confirm-purpose-and-route");
      held.push({ ...base, reason });
      continue;
    }
    ready.push({
      ...base,
      channel: publicUrl(candidate.channel, "contact route"),
      draft: required(candidate.draft, "review draft"),
      status: "needs-approval",
    });
  }

  ready.sort((a, b) => ranks[a.kind] - ranks[b.kind] || a.id.localeCompare(b.id));
  for (const candidate of ready.slice(reviewLimit)) {
    const { draft, channel, status, ...base } = candidate;
    held.push({ ...base, reason: "review-batch-limit" });
  }
  return {
    asOf,
    status: "review-only",
    review: ready.slice(0, reviewLimit),
    held: held.sort((a, b) => a.id.localeCompare(b.id)),
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    if (process.argv.length !== 3) throw new Error("Usage: node tools/acquisition-review.mjs input.json");
    const input = JSON.parse(await readFile(process.argv[2], "utf8"));
    process.stdout.write(JSON.stringify(buildReview(input), null, 2) + "\n");
  } catch (error) {
    process.stderr.write(`Acquisition review failed: ${error.message}\n`);
    process.exitCode = 1;
  }
}
