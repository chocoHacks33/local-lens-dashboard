import test from "node:test";
import assert from "node:assert/strict";
import { outingDays } from "../src/dashboard.js";

test("Show how many outing days the shortlist spans", () => {
  assert.equal(outingDays([]), 0);
  const times = ["2026-11-01T15:59Z", "2026-11-01T16:00Z", "2026-11-02T04:00Z"];
  assert.equal(outingDays(times.map(startsAt => ({ startsAt }))), 2);
});
