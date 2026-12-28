const currencyFormatter = new Intl.NumberFormat("en-SG", {
  style: "currency",
  currency: "SGD",
  maximumFractionDigits: 0
});

const dateFormatter = new Intl.DateTimeFormat("en-SG", {
  timeZone: "Asia/Singapore",
  weekday: "short",
  day: "numeric",
  month: "short",
  hour: "numeric",
  minute: "2-digit"
});

export function eventCalendarParts(startsAt) {
  const date = new Date(startsAt);
  const options = { timeZone: "Asia/Singapore" };
  return {
    month: date.toLocaleDateString("en-SG", { ...options, month: "short" }),
    day: date.toLocaleDateString("en-SG", { ...options, day: "numeric" })
  };
}

export function sortEvents(items) {
  return [...items].sort((left, right) => new Date(left.startsAt) - new Date(right.startsAt));
}

export function summarizeEvents(items) {
  return {
    count: items.length,
    ticketTotal: items.reduce((sum, event) => sum + event.price, 0),
    categoryCount: new Set(items.map((event) => event.category)).size
  };
}

export function formatMoney(amount) {
  return currencyFormatter.format(amount);
}

export function formatEventDate(startsAt) {
  return dateFormatter.format(new Date(startsAt));
}

