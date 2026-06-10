"use client";

import { useEffect, useMemo, useState } from "react";
import {
  DateRange,
  formatDateKey,
  formatMonthYear,
  formatRangeLabel,
  getMonthGrid,
} from "@/lib/calendar";
import {
  loadNotes,
  monthKey,
  rangeKey,
  saveNotes,
  type NotesStore,
} from "@/lib/storage";
import { CalendarBinder } from "./CalendarBinder";
import { CalendarGrid } from "./CalendarGrid";
import { HeroImage } from "./HeroImage";
import { MonthHeader } from "./MonthHeader";
import { NotesPanel } from "./NotesPanel";

export function WallCalendar() {
  const today = useMemo(() => new Date(), []);
  const [viewDate, setViewDate] = useState(
    () => new Date(today.getFullYear(), today.getMonth(), 1),
  );
  const [range, setRange] = useState<DateRange>({ start: null, end: null });
  const [notes, setNotes] = useState<NotesStore>({ monthNotes: {}, rangeNotes: {} });
  const [notesMode, setNotesMode] = useState<"month" | "range">("month");
  const [ready, setReady] = useState(false);

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const days = useMemo(() => getMonthGrid(year, month), [year, month]);
  const currentMonthKey = monthKey(year, month);

  const activeRangeKey =
    range.start && range.end
      ? rangeKey(formatDateKey(range.start), formatDateKey(range.end))
      : null;

  useEffect(() => {
    setNotes(loadNotes());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    saveNotes(notes);
  }, [notes, ready]);

  useEffect(() => {
    if (range.start && range.end) {
      setNotesMode("range");
    }
  }, [range.start, range.end]);

  function handleSelectDate(date: Date) {
    if (!range.start || (range.start && range.end)) {
      setRange({ start: date, end: null });
      return;
    }

    if (range.start && !range.end) {
      if (date < range.start) {
        setRange({ start: date, end: range.start });
      } else {
        setRange({ start: range.start, end: date });
      }
    }
  }

  function handleMonthNoteChange(value: string) {
    setNotes((prev) => ({
      ...prev,
      monthNotes: { ...prev.monthNotes, [currentMonthKey]: value },
    }));
  }

  function handleRangeNoteChange(value: string) {
    if (!activeRangeKey) return;
    setNotes((prev) => ({
      ...prev,
      rangeNotes: { ...prev.rangeNotes, [activeRangeKey]: value },
    }));
  }

  function clearRange() {
    setRange({ start: null, end: null });
    setNotesMode("month");
  }

  const monthNote = notes.monthNotes[currentMonthKey] ?? "";
  const rangeNote = activeRangeKey ? (notes.rangeNotes[activeRangeKey] ?? "") : "";

  return (
    <div className="page-shell">
      <div className="calendar-card">
        <CalendarBinder />

        <div className="calendar-top">
          <HeroImage
            month={month}
            alt={`Scenic illustration for ${formatMonthYear(viewDate)}`}
          />
          <MonthHeader
            label={formatMonthYear(viewDate)}
            onPrev={() => setViewDate(new Date(year, month - 1, 1))}
            onNext={() => setViewDate(new Date(year, month + 1, 1))}
          />
        </div>

        <div className="calendar-body">
          <div className="notes-toggle">
            <button
              type="button"
              className={notesMode === "month" ? "toggle-btn active" : "toggle-btn"}
              onClick={() => setNotesMode("month")}
            >
              Month notes
            </button>
            <button
              type="button"
              className={notesMode === "range" ? "toggle-btn active" : "toggle-btn"}
              onClick={() => setNotesMode("range")}
              disabled={!range.start}
            >
              Range notes
            </button>
          </div>

          <div className="calendar-layout">
            <NotesPanel
              mode={notesMode}
              label={
                notesMode === "month"
                  ? formatMonthYear(viewDate)
                  : formatRangeLabel(range)
              }
              value={notesMode === "month" ? monthNote : rangeNote}
              onChange={
                notesMode === "month" ? handleMonthNoteChange : handleRangeNoteChange
              }
              onClearRange={notesMode === "range" ? clearRange : undefined}
            />

            <CalendarGrid
              days={days}
              range={range}
              today={today}
              onSelectDate={handleSelectDate}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
