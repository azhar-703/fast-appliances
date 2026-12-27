// Customers get a 3-hour arrival window, not an exact time. There is no limit on how many jobs
// share a window. A booking is saved with the time its window starts.
const START_HOURS = [8, 11, 14, 17, 19];

const clock = (hour: number) => `${hour % 12 || 12}${hour < 12 ? "am" : "pm"}`;
const label = (start: number) => `${clock(start)} to ${clock(start + 3)}`;

export const VISIT_WINDOWS = START_HOURS.map((start) => ({
  value: `${String(start).padStart(2, "0")}:00`,
  label: label(start),
  endHour: start + 3,
}));

// The window a time falls in, for example "14:30" gives "between 2pm and 5pm".
export function arrivalWindow(time: string) {
  const [h, m] = time.split(":").map(Number);
  const start = START_HOURS.filter((s) => s <= h).pop();
  if (start === undefined || h >= start + 3) return `around ${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "am" : "pm"}`;
  return `between ${clock(start)} and ${clock(start + 3)}`;
}
