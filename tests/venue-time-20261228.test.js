import test from "node:test";
import assert from "node:assert/strict";
import { eventCalendarParts, formatEventDate } from "../src/dashboard.js";

test("Keep event badges and times in Singapore time", () => {
  const instant = "2026-10-31T16:30:00Z";
  assert.deepEqual(eventCalendarParts(instant), { month: "Nov", day: "1" });
  assert.match(formatEventDate(instant), /Sun/);
});
