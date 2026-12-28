import test from "node:test";
import assert from "node:assert/strict";
import { shortlistMessage } from "../src/dashboard.js";

test("Explain empty shortlists and handle singular event counts", () => {
  assert.match(shortlistMessage(0), /No events listed/);
  assert.equal(shortlistMessage(1), "1 curated event");
  assert.equal(shortlistMessage(3), "3 curated events");
});
