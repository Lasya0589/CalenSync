type MonthHeaderProps = {
  label: string;
  onPrev: () => void;
  onNext: () => void;
};

export function MonthHeader({ label, onPrev, onNext }: MonthHeaderProps) {
  return (
    <div className="month-header">
      <button
        type="button"
        className="nav-btn"
        onClick={onPrev}
        aria-label="Previous month"
      >
        ‹
      </button>
      <h2 className="month-title">{label}</h2>
      <button
        type="button"
        className="nav-btn"
        onClick={onNext}
        aria-label="Next month"
      >
        ›
      </button>
    </div>
  );
}
