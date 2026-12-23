// timeZone "UTC" is needed: the timestamps are UTC midnight, and formatting
// them in a negative-offset time zone would show the previous day.
export const formatDate = (t: number): string =>
  new Date(t).toLocaleDateString("en-GB", {
    timeZone: "UTC",
    day: "2-digit",
    month: "short",
    year: "2-digit",
  });
