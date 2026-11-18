import assert from "node:assert/strict";
import test from "node:test";
import { buildAudit, formatCents, seedSubscriptions } from "../lib/audit.ts";

test("seed report reconciles in integer cents", () => {
  const report = buildAudit(seedSubscriptions);
  assert.equal(report.currentCents, 234200);
  assert.equal(report.savingsCents, 29000);
  assert.equal(report.annualSavingsCents, 348000);
  assert.ok(Number.isInteger(report.currentCents));
});

test("critical findings are review-only and count no savings", () => {
  const report = buildAudit(seedSubscriptions);
  for (const finding of report.findings.filter((item) => item.targetIds.some((id) => ["frontdesk","imaging","recall","forms","backup"].includes(id)))) {
    assert.equal(finding.reviewOnly, true);
    assert.equal(finding.savingsCents, 0);
  }
});

test("excluding a subscription removes its counted action", () => {
  const report = buildAudit(seedSubscriptions.map((item) => item.id === "phone" ? { ...item, included:false } : item));
  assert.equal(report.savingsCents, 11900);
});

test("money formatter rejects non-integer cents", () => {
  assert.throws(() => formatCents(10.5));
});