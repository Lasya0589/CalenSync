export type NotesStore = {
  monthNotes: Record<string, string>;
  rangeNotes: Record<string, string>;
};

const STORAGE_KEY = "wall-calendar-notes";

const EMPTY_STORE: NotesStore = {
  monthNotes: {},
  rangeNotes: {},
};

export function loadNotes(): NotesStore {
  if (typeof window === "undefined") return EMPTY_STORE;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_STORE;
    const parsed = JSON.parse(raw) as NotesStore;
    return {
      monthNotes: parsed.monthNotes ?? {},
      rangeNotes: parsed.rangeNotes ?? {},
    };
  } catch {
    return EMPTY_STORE;
  }
}

export function saveNotes(store: NotesStore): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
}

export function monthKey(year: number, month: number): string {
  return `${year}-${String(month + 1).padStart(2, "0")}`;
}

export function rangeKey(start: string, end: string): string {
  return start <= end ? `${start}_${end}` : `${end}_${start}`;
}
