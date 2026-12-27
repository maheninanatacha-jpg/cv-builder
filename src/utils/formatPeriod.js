export default function formatPeriod(startDate, endDate) {
  const start = startDate.slice(0, 4);
  const end = endDate.slice(0, 4);

  if (!start) return end;
  return `${start} - ${end || "Présent"}`;
}