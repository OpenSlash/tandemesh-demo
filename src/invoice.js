/** Adds the lines of an invoice, in cents. */
export function total(lines) {
  return lines.reduce((sum, line) => sum + line.quantity * line.unitPrice, 0);
}

/** Writes an amount in cents as money, e.g. 129900 as "$1,299.00". */
export function formatAmount(cents, currency = "USD") {
  return new Intl.NumberFormat("en-US", { style: "currency", currency }).format(cents / 100);
}

/** Writes a due date such as "2026-03-01" as "Mar 1, 2026". */
export function formatDueDate(date) {
  return new Date(date).toLocaleDateString("en-US", { dateStyle: "medium", timeZone: "UTC" });
}
