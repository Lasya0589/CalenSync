import { CalendarDay } from "@/lib/calendar";

type DayCellProps = {
  day: CalendarDay;
  isToday: boolean;
  isStart: boolean;
  isEnd: boolean;
  inRange: boolean;
  onSelect: (date: Date) => void;
};

export function DayCell({
  day,
  isToday,
  isStart,
  isEnd,
  inRange,
  onSelect,
}: DayCellProps) {
  const classes = [
    "day-cell",
    !day.isCurrentMonth && "day-cell--muted",
    day.isWeekend && "day-cell--weekend",
    inRange && "day-cell--in-range",
    isStart && "day-cell--start",
    isEnd && "day-cell--end",
    isToday && "day-cell--today",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type="button"
      className={classes}
      onClick={() => onSelect(day.date)}
      aria-label={day.date.toDateString()}
      aria-pressed={isStart || isEnd || inRange}
    >
      <span>{day.day}</span>
    </button>
  );
}
