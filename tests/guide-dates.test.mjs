import test from "node:test";
import assert from "node:assert/strict";
import { guides } from "../src/field/guides.ts";
import { formatGuideDate, guideUpdated } from "../src/field/guideDates.ts";

test("every live guide has a real updated date", () => {
  const today = new Date().toISOString().slice(0, 10);
  for (const g of guides) {
    const date = guideUpdated(g.slug);
    assert.ok(date, `${g.slug} has no date; run node scripts/update-guide-dates.mjs`);
    assert.match(date, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(date >= "2026-12-01" && date <= today, `${g.slug} date out of range: ${date}`);
  }
});

test("guide dates are formatted without time-zone shifts", () => {
  assert.equal(formatGuideDate("2027-01-01"), "1 Jan 2027");
  assert.equal(formatGuideDate("2026-12-27"), "27 Dec 2026");
  assert.equal(guideUpdated("not-a-guide"), undefined);
});
