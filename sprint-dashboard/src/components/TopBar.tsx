type TopBarProps = {
  title: string;
  dateLabel: string;
  onSave: () => void;
  showOverwrite: boolean;
  onConfirmOverwrite: () => void;
  onCancelOverwrite: () => void;
};

export function TopBar({
  title,
  dateLabel,
  onSave,
  showOverwrite,
  onConfirmOverwrite,
  onCancelOverwrite,
}: TopBarProps) {
  return (
    <header className="grid grid-cols-[1fr_auto_1fr] items-center h-[52px] px-5 bg-card border-b border-border shrink-0">
      <h1 className="text-[18px] font-semibold text-primary">{title}</h1>
      <span className="hidden sm:block text-[13px] text-muted text-center">
        {dateLabel}
      </span>
      <div className="flex items-center justify-end gap-3">
        {showOverwrite && (
          <div className="flex items-center gap-2 text-[12px] text-warning">
            <span>Today already logged. Overwrite?</span>
            <button
              type="button"
              onClick={onConfirmOverwrite}
              className="text-accent font-medium hover:underline cursor-pointer"
            >
              Confirm
            </button>
            <button
              type="button"
              onClick={onCancelOverwrite}
              className="text-secondary font-medium hover:underline cursor-pointer"
            >
              Cancel
            </button>
          </div>
        )}
        <button
          type="button"
          onClick={onSave}
          className="h-[34px] px-4 bg-accent text-white text-[13px] font-medium rounded-[6px] hover:opacity-90 transition-opacity cursor-pointer"
        >
          Save Progress
        </button>
      </div>
    </header>
  );
}
