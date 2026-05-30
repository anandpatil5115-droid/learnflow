import { useCallback, useMemo, useState } from 'react';
import { CalendarStrip } from './components/CalendarStrip';
import { DonutChart } from './components/DonutChart';
import { HabitCards } from './components/HabitCards';
import { HistoryView } from './components/HistoryView';
import { MobileNav } from './components/MobileNav';
import { MotivationStrip } from './components/MotivationStrip';
import { Sidebar } from './components/Sidebar';
import { Toast } from './components/Toast';
import { TopBar } from './components/TopBar';
import {
  DraftLog,
  EMPTY_DRAFT,
  ToastState,
  TrackerData,
  View,
} from './types';
import {
  getCurrentDay,
  getHabitPercentages,
  getOverallPct,
  getStreak,
  getTodayDraftTotals,
} from './utils/calculations';
import {
  draftFromLog,
  draftToLog,
  formatDateKey,
  formatDisplayDate,
  getLogForDate,
  hasAnyProgress,
  isPerfectDay,
  loadTrackerData,
  saveTrackerData,
} from './utils/helpers';

function getInitialDraft(data: TrackerData): DraftLog {
  const todayKey = formatDateKey(new Date());
  const existing = getLogForDate(data.logs, todayKey);
  return existing ? draftFromLog(existing) : { ...EMPTY_DRAFT };
}

export default function App() {
  const [data, setData] = useState<TrackerData>(() => loadTrackerData());
  const [draft, setDraft] = useState<DraftLog>(() => getInitialDraft(loadTrackerData()));
  const [view, setView] = useState<View>('overview');
  const [toast, setToast] = useState<ToastState>(null);
  const [showOverwrite, setShowOverwrite] = useState(false);
  const [jobsTouched, setJobsTouched] = useState(false);

  const today = useMemo(() => new Date(), []);
  const todayKey = formatDateKey(today);
  const currentDay = getCurrentDay(data.startDate, today);
  const streak = getStreak(data.logs, data.startDate, today);

  const draftTotals = useMemo(
    () => getTodayDraftTotals(data.logs, todayKey, draft),
    [data.logs, todayKey, draft],
  );

  const mergedLogs = useMemo(() => {
    const withoutToday = data.logs.filter((l) => l.date !== todayKey);
    if (!hasAnyProgress(draft)) return data.logs;
    return [...withoutToday, draftToLog(todayKey, draft)];
  }, [data.logs, todayKey, draft]);

  const habitPcts = getHabitPercentages(data.logs);
  const overallPct = getOverallPct(data.logs);

  const handleDraftChange = useCallback((patch: Partial<DraftLog>) => {
    setDraft((prev) => ({ ...prev, ...patch }));
  }, []);

  const persistSave = useCallback(() => {
    const newLog = draftToLog(todayKey, draft);
    const withoutToday = data.logs.filter((l) => l.date !== todayKey);
    const newData: TrackerData = {
      ...data,
      logs: [...withoutToday, newLog],
    };
    setData(newData);
    saveTrackerData(newData);
    setShowOverwrite(false);

    if (isPerfectDay(newLog)) {
      setToast({ message: '🔥 Perfect day logged.', variant: 'success' });
    } else {
      setToast({
        message: `Progress saved for ${formatDisplayDate(today)}.`,
        variant: 'info',
      });
    }
  }, [data, draft, today, todayKey]);

  const handleSave = useCallback(() => {
    if (!hasAnyProgress(draft)) return;

    const existing = getLogForDate(data.logs, todayKey);
    if (existing && !showOverwrite) {
      setShowOverwrite(true);
      return;
    }

    persistSave();
  }, [draft, data.logs, todayKey, showOverwrite, persistSave]);

  const handleConfirmOverwrite = useCallback(() => {
    persistSave();
  }, [persistSave]);

  const handleCancelOverwrite = useCallback(() => {
    setShowOverwrite(false);
  }, []);

  const handleDelete = useCallback(
    (date: string) => {
      const newData: TrackerData = {
        ...data,
        logs: data.logs.filter((l) => l.date !== date),
      };
      setData(newData);
      saveTrackerData(newData);
      if (date === todayKey) {
        setDraft({ ...EMPTY_DRAFT });
        setJobsTouched(false);
      }
    },
    [data, todayKey],
  );

  return (
    <div className="min-h-screen bg-page-bg flex">
      <Sidebar
        activeView={view}
        onViewChange={setView}
        currentDay={currentDay}
        streak={streak}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <MobileNav
          activeView={view}
          onViewChange={setView}
          currentDay={currentDay}
          streak={streak}
        />

        <div className="flex flex-1 flex-col md:flex-row min-h-0">
          <main className="flex-1 flex flex-col min-w-0 bg-page-bg">
            <div className="relative">
              {view === 'overview' && (
                <TopBar
                  title="Today's Log"
                  dateLabel={formatDisplayDate(today)}
                  onSave={handleSave}
                  showOverwrite={showOverwrite}
                  onConfirmOverwrite={handleConfirmOverwrite}
                  onCancelOverwrite={handleCancelOverwrite}
                />
              )}
            </div>

            {view === 'overview' ? (
              <HabitCards
                draft={draft}
                onDraftChange={handleDraftChange}
                systemDesignTotal={draftTotals.systemDesignTotal}
                dsaTotal={draftTotals.dsaTotal}
                jsReactTotal={draftTotals.jsReactTotal}
                jobsTotal={draftTotals.jobsTotal}
                currentDay={currentDay}
                jobsTouched={jobsTouched}
                onJobsTouched={() => setJobsTouched(true)}
              />
            ) : (
              <HistoryView logs={data.logs} onDelete={handleDelete} />
            )}
          </main>

          {view === 'overview' && (
            <aside className="w-full md:w-[300px] shrink-0 bg-card border-t md:border-t-0 md:border-l border-border p-5">
              <DonutChart
                systemDesignPct={habitPcts.systemDesign}
                dsaPct={habitPcts.dsa}
                jsReactPct={habitPcts.jsReact}
                jobsPct={habitPcts.jobs}
                overallPct={overallPct}
              />
              <MotivationStrip overallPct={overallPct} />
              <CalendarStrip
                logs={mergedLogs}
                startDate={data.startDate}
                currentDay={currentDay}
              />
            </aside>
          )}
        </div>
      </div>

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
