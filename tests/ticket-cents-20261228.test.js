import test from "node:test";
import assert from "node:assert/strict";
import { formatMoney } from "../src/dashboard.js";

test("Preserve cents in SGD ticket prices and totals", () => {
  assert.match(formatMoney(12.75), /12\.75$/);
  assert.match(formatMoney(0.1 + 0.2), /0\.3$/);
  assert.match(formatMoney(12), /12$/);
});
