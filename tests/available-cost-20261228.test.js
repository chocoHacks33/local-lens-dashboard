import test from "node:test";
import assert from "node:assert/strict";
import { availableTicketCost } from "../src/dashboard.js";

test("Separate bookable ticket cost when paid events fill up", () => {
  assert.equal(availableTicketCost([]), 0);
  assert.equal(availableTicketCost([
    { price: 20, attending: 10, capacity: 10 },
    { price: 12, attending: 9, capacity: 10 },
    { price: 0, attending: 2, capacity: 5 }
  ]), 12);
});
