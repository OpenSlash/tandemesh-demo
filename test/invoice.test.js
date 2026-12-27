import assert from "node:assert/strict";
import { test } from "node:test";
import { formatAmount, formatDueDate, total } from "../src/invoice.js";

test("adds quantity times price of every line", () => {
  assert.equal(total([{ quantity: 2, unitPrice: 1500 }, { quantity: 1, unitPrice: 999 }]), 3999);
});

test("writes an amount as money", () => {
  assert.equal(formatAmount(129900), "$1,299.00");
});

test("writes a due date", () => {
  assert.equal(formatDueDate("2026-03-01"), "Mar 1, 2026");
});
