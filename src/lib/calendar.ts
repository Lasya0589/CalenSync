export const WEEKDAYS = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"] as const;

export type CalendarDay = {
  date: Date;
  day: number;
  isCurrentMonth: boolean;
  isWeekend: boolean;
};

export type DateRange = {
  start: Date | null;
  end: Date | null;
};

export function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function dayTimestamp(date: Date): number {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
}

export function isBetween(date: Date, start: Date, end: Date): boolean {
  const time = dayTimestamp(date);
  const min = Math.min(dayTimestamp(start), dayTimestamp(end));
  const max = Math.max(dayTimestamp(start), dayTimestamp(end));
  return time >= min && time <= max;
}

export function formatMonthYear(date: Date): string {
  const year = date.getFullYear();
  const month = date.toLocaleString("en-US", { month: "long" }).toUpperCase();
  return `${year} ${month}`;
}

export function formatDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function formatRangeLabel(range: DateRange): string {
  if (!range.start) return "No dates selected";
  if (!range.end || isSameDay(range.start, range.end)) {
    return range.start.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  }

  const start = range.start.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
  const end = range.end.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  return `${start} – ${end}`;
}

export function getMonthGrid(year: number, month: number): CalendarDay[] {
  const firstOfMonth = new Date(year, month, 1);
  const startOffset = (firstOfMonth.getDay() + 6) % 7;
  const gridStart = new Date(year, month, 1 - startOffset);

  return Array.from({ length: 42 }, (_, index) => {
    const date = new Date(
      gridStart.getFullYear(),
      gridStart.getMonth(),
      gridStart.getDate() + index,
    );
    const dayOfWeek = date.getDay();

    return {
      date,
      day: date.getDate(),
      isCurrentMonth: date.getMonth() === month,
      isWeekend: dayOfWeek === 0 || dayOfWeek === 6,
    };
  });
}
