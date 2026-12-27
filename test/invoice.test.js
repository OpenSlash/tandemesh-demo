import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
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

test("preserves the due date in New York", () => {
  const invoice = new URL("../src/invoice.js", import.meta.url);
  const script = `
    import { formatDueDate } from "${invoice.href}";
    process.stdout.write(formatDueDate("2026-03-01"));
  `;
  const result = execFileSync(process.execPath, ["--input-type=module", "-e", script], {
    env: { ...process.env, TZ: "America/New_York" },
    encoding: "utf8",
  });
  assert.equal(result, "Mar 1, 2026");
});
