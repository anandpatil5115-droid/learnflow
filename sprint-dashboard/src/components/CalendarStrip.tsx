import { SPRINT_DAYS } from '../types';
import { getDayStatus, getLogForDate } from '../utils/helpers';
import { getSprintDateKey } from '../utils/calculations';
import { DayLog } from '../types';

type CalendarStripProps = {
  logs: DayLog[];
  startDate: string;
  currentDay: number;
};

const statusClasses: Record<string, string> = {
  future: 'bg-page-bg text-muted',
  perfect: 'bg-accent text-white',
  partial: 'bg-[#EEF2FF] text-accent',
  missed: 'bg-[#FEF2F2] text-danger',
};

export function CalendarStrip({ logs, startDate, currentDay }: CalendarStripProps) {
  const days = Array.from({ length: SPRINT_DAYS }, (_, i) => i + 1);

  return (
    <section className="mt-6">
      <h3 className="text-[13px] font-medium text-secondary mb-4">Sprint Calendar</h3>
      <div className="grid grid-cols-3 gap-1.5">
        {days.map((dayNum) => {
          const dateKey = getSprintDateKey(startDate, dayNum);
          const log = getLogForDate(logs, dateKey);
          const isToday = dayNum === currentDay;
          const status =
            isToday && !log ? 'future' : getDayStatus(dayNum, currentDay, log);

          return (
            <div
              key={dayNum}
              className={`w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-medium ${statusClasses[status]} ${
                isToday ? 'ring-2 ring-accent' : ''
              }`}
            >
              {dayNum}
            </div>
          );
        })}
      </div>
    </section>
  );
}
