export function CalendarBinder() {
  return (
    <div className="binder" aria-hidden="true">
      {Array.from({ length: 12 }).map((_, index) => (
        <span key={index} className="binder-ring" />
      ))}
    </div>
  );
}
