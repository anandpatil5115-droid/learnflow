import { Trash2 } from 'lucide-react';
import { DayLog } from '../types';
import { isPerfectDay } from '../utils/helpers';

type HistoryViewProps = {
  logs: DayLog[];
  onDelete: (date: string) => void;
};

function formatTableDate(dateKey: string): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function HistoryView({ logs, onDelete }: HistoryViewProps) {
  const sorted = [...logs].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );

  const handleDelete = (date: string) => {
    if (window.confirm(`Delete entry for ${formatTableDate(date)}?`)) {
      onDelete(date);
    }
  };

  return (
    <div className="p-5">
      <div className="flex items-center gap-3 mb-5">
        <h2 className="text-[18px] font-semibold text-primary">History Log</h2>
        <span className="text-[12px] text-muted bg-page-bg px-2.5 py-0.5 rounded-full border border-border">
          {sorted.length} entries
        </span>
      </div>

      {sorted.length === 0 ? (
        <p className="text-[13px] text-muted">No entries yet. Save your first day!</p>
      ) : (
        <div className="border border-border rounded-[10px] overflow-hidden bg-card">
          <table className="w-full text-[13px]">
            <thead>
              <tr className="border-b border-border text-left text-secondary">
                <th className="px-4 py-3 font-medium">Date</th>
                <th className="px-3 py-3 font-medium text-center">📖</th>
                <th className="px-3 py-3 font-medium">💻 DSA</th>
                <th className="px-3 py-3 font-medium text-center">⚛️</th>
                <th className="px-3 py-3 font-medium">💼 Jobs</th>
                <th className="px-3 py-3 font-medium">Status</th>
                <th className="px-3 py-3 w-10" />
              </tr>
            </thead>
            <tbody>
              {sorted.map((log, idx) => {
                const perfect = isPerfectDay(log);
                return (
                  <tr
                    key={log.date}
                    className={idx % 2 === 1 ? 'bg-[#FAFAFA]' : 'bg-card'}
                  >
                    <td className="px-4 py-3 text-primary">{formatTableDate(log.date)}</td>
                    <td className="px-3 py-3 text-center">
                      {log.systemDesign ? '✓' : '—'}
                    </td>
                    <td className="px-3 py-3 text-primary">{log.dsaCount}</td>
                    <td className="px-3 py-3 text-center">
                      {log.jsReact ? '✓' : '—'}
                    </td>
                    <td className="px-3 py-3 text-primary">{log.jobsApplied}</td>
                    <td className="px-3 py-3">
                      <span
                        className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${
                          perfect
                            ? 'bg-[#DCFCE7] text-success'
                            : 'bg-page-bg text-muted'
                        }`}
                      >
                        {perfect ? 'Perfect' : 'Partial'}
                      </span>
                    </td>
                    <td className="px-3 py-3">
                      <button
                        type="button"
                        onClick={() => handleDelete(log.date)}
                        className="p-1 text-muted hover:text-danger transition-colors cursor-pointer"
                        aria-label="Delete entry"
                      >
                        <Trash2 size={14} strokeWidth={1.75} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
