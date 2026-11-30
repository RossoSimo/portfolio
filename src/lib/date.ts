const monthYearFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
});

const fullDateFormatter = new Intl.DateTimeFormat("en-US", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

export function formatMonthYear(date: Date) {
  return monthYearFormatter.format(date);
}

export function formatFullDate(date: Date) {
  return fullDateFormatter.format(date);
}

export function formatDateRange(startDate: Date, endDate: Date | null) {
  const end = endDate ? formatMonthYear(endDate) : "Present";
  return `${formatMonthYear(startDate)} - ${end}`;
}
