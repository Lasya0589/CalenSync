import {
  CalendarDay,
  DateRange,
  WEEKDAYS,
  isBetween,
  isSameDay,
} from "@/lib/calendar";
import { DayCell } from "./DayCell";

type CalendarGridProps = {
  days: CalendarDay[];
  range: DateRange;
  today: Date;
  onSelectDate: (date: Date) => void;
};

export function CalendarGrid({
  days,
  range,
  today,
  onSelectDate,
}: CalendarGridProps) {
  return (
    <div className="calendar-grid-wrap">
      <div className="weekday-row">
        {WEEKDAYS.map((label) => (
          <div
            key={label}
            className={`weekday-label ${label === "SAT" || label === "SUN" ? "weekday-label--weekend" : ""}`}
          >
            {label}
          </div>
        ))}
      </div>
      <div className="calendar-grid">
        {days.map((day) => {
          const isStart = range.start ? isSameDay(day.date, range.start) : false;
          const isEnd = range.end ? isSameDay(day.date, range.end) : false;
          const inRange =
            range.start && range.end
              ? isBetween(new Date(day.date), range.start, range.end) &&
                !isStart &&
                !isEnd
              : false;

          return (
            <DayCell
              key={day.date.toISOString()}
              day={day}
              isToday={isSameDay(day.date, today)}
              isStart={isStart}
              isEnd={isEnd}
              inRange={inRange}
              onSelect={onSelectDate}
            />
          );
        })}
      </div>
    </div>
  );
}
