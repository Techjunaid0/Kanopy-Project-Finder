const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

// UTC keeps a date-only value on the same day in every time zone.
const date = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

export function formatBudget(budget: number | null): string {
  return budget === null ? "Not disclosed" : currency.format(budget);
}

export function formatDate(isoDate: string): string {
  return date.format(new Date(isoDate));
}
