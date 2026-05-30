import { DayLog, DraftLog, STORAGE_KEY, TrackerData } from '../types';

export function formatDateKey(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function parseDateKey(key: string): Date {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function daysBetween(start: string, end: Date): number {
  const startDate = parseDateKey(start);
  const msPerDay = 86400000;
  const startUtc = Date.UTC(startDate.getFullYear(), startDate.getMonth(), startDate.getDate());
  const endUtc = Date.UTC(end.getFullYear(), end.getMonth(), end.getDate());
  return Math.floor((endUtc - startUtc) / msPerDay);
}

export function formatDisplayDate(date: Date): string {
  return date.toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
}

export function loadTrackerData(): TrackerData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as TrackerData;
      if (parsed.logs && parsed.startDate) return parsed;
    }
  } catch {
    /* use default */
  }
  const today = formatDateKey(new Date());
  return { logs: [], startDate: today };
}

export function saveTrackerData(data: TrackerData): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function getLogForDate(logs: DayLog[], dateKey: string): DayLog | undefined {
  return logs.find((l) => l.date === dateKey);
}

export function draftFromLog(log: DayLog): DraftLog {
  return {
    systemDesign: log.systemDesign,
    dsaCount: log.dsaCount,
    jsReact: log.jsReact,
    jsReactNote: log.jsReactNote ?? '',
    jobsApplied: log.jobsApplied,
  };
}

export function draftToLog(date: string, draft: DraftLog): DayLog {
  return {
    date,
    systemDesign: draft.systemDesign,
    dsaCount: draft.dsaCount,
    jsReact: draft.jsReact,
    jsReactNote: draft.jsReactNote.trim() || undefined,
    jobsApplied: draft.jobsApplied,
  };
}

export function hasAnyProgress(draft: DraftLog): boolean {
  return (
    draft.systemDesign ||
    draft.dsaCount > 0 ||
    draft.jsReact ||
    draft.jobsApplied > 0
  );
}

export function isPerfectDay(log: DayLog): boolean {
  return (
    log.systemDesign &&
    log.dsaCount >= 7 &&
    log.jsReact &&
    log.jobsApplied >= 3
  );
}

export function isMissedDay(log: DayLog): boolean {
  return (
    !log.systemDesign &&
    log.dsaCount === 0 &&
    !log.jsReact &&
    log.jobsApplied === 0
  );
}

export type DayStatus = 'future' | 'perfect' | 'partial' | 'missed';

export function getDayStatus(
  dayNum: number,
  currentDay: number,
  log: DayLog | undefined,
): Exclude<DayStatus, 'today'> {
  if (dayNum > currentDay) return 'future';
  if (!log) return 'missed';
  if (isPerfectDay(log)) return 'perfect';
  if (isMissedDay(log)) return 'missed';
  return 'partial';
}

export function getMotivationMessage(overallPct: number): string {
  if (overallPct >= 100) return 'Sprint complete. You did the work.';
  if (overallPct >= 80) return "Final push. Everything you've done leads here.";
  if (overallPct >= 60) return 'The hard part is behind you. Finish strong.';
  if (overallPct >= 40) return 'Halfway through. This is where it counts.';
  if (overallPct >= 20) return "Momentum is building. Don't break the chain.";
  return 'Build the foundation. One day at a time.';
}

export type PaceStatus = 'On track' | 'Behind' | 'Ahead';

export function getDsaPace(dsaTotal: number, currentDay: number): PaceStatus {
  const expected = (100 / 15) * currentDay;
  const diff = dsaTotal - expected;
  if (diff > 2) return 'Ahead';
  if (diff < -2) return 'Behind';
  return 'On track';
}
