type NotesPanelProps = {
  mode: "month" | "range";
  label: string;
  value: string;
  onChange: (value: string) => void;
  onClearRange?: () => void;
};

export function NotesPanel({
  mode,
  label,
  value,
  onChange,
  onClearRange,
}: NotesPanelProps) {
  return (
    <aside className="notes-panel">
      <div className="notes-header">
        <div>
          <p className="notes-kicker">{mode === "month" ? "Monthly memo" : "Range notes"}</p>
          <h3 className="notes-title">Notes</h3>
        </div>
        {mode === "range" && onClearRange && (
          <button type="button" className="clear-btn" onClick={onClearRange}>
            Clear range
          </button>
        )}
      </div>
      <p className="notes-context">{label}</p>
      <div className="notes-lines">
        <textarea
          className="notes-input"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={
            mode === "month"
              ? "Write reminders for this month..."
              : "Add notes for the selected date range..."
          }
          rows={10}
        />
      </div>
      <p className="notes-hint">Saved automatically to this browser.</p>
    </aside>
  );
}
