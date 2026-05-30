import { DayLog, SPRINT_DAYS } from '../types';
import { daysBetween, formatDateKey, getLogForDate } from './helpers';

export function getCurrentDay(startDate: string, today: Date = new Date()): number {
  const diff = daysBetween(startDate, today) + 1;
  return Math.min(Math.max(diff, 1), SPRINT_DAYS);
}

export function getSprintDateKey(startDate: string, dayNum: number): string {
  const start = new Date(startDate + 'T00:00:00');
  start.setDate(start.getDate() + dayNum - 1);
  return formatDateKey(start);
}

export function getSystemDesignTotal(logs: DayLog[]): number {
  return logs.filter((l) => l.systemDesign).length;
}

export function getJsReactTotal(logs: DayLog[]): number {
  return logs.filter((l) => l.jsReact).length;
}

export function getDsaTotal(logs: DayLog[]): number {
  return logs.reduce((sum, l) => sum + l.dsaCount, 0);
}

export function getJobsTotal(logs: DayLog[]): number {
  return logs.reduce((sum, l) => sum + l.jobsApplied, 0);
}

export function getHabitPercentages(logs: DayLog[]) {
  const systemDesign = (getSystemDesignTotal(logs) / 15) * 100;
  const dsa = (getDsaTotal(logs) / 100) * 100;
  const jsReact = (getJsReactTotal(logs) / 15) * 100;
  const jobs = (getJobsTotal(logs) / 45) * 100;
  return { systemDesign, dsa, jsReact, jobs };
}

export function getOverallPct(logs: DayLog[]): number {
  const { systemDesign, dsa, jsReact, jobs } = getHabitPercentages(logs);
  return (systemDesign + dsa + jsReact + jobs) / 4;
}

export function getDailyDsaNeeded(dsaTotal: number, currentDay: number): number {
  return Math.ceil((100 - dsaTotal) / Math.max(1, 15 - currentDay + 1));
}

export function getStreak(logs: DayLog[], startDate: string, today: Date = new Date()): number {
  const currentDay = getCurrentDay(startDate, today);
  let streak = 0;

  for (let day = currentDay; day >= 1; day--) {
    const dateKey = getSprintDateKey(startDate, day);
    const log = getLogForDate(logs, dateKey);

    if (!log) {
      if (day === currentDay) continue;
      break;
    }

    if (
      log.systemDesign &&
      log.dsaCount >= 7 &&
      log.jsReact &&
      log.jobsApplied >= 3
    ) {
      streak++;
    } else {
      break;
    }
  }

  return streak;
}

export function getTodayDraftTotals(logs: DayLog[], todayKey: string, draft: {
  systemDesign: boolean;
  dsaCount: number;
  jsReact: boolean;
  jobsApplied: number;
}) {
  const existing = getLogForDate(logs, todayKey);
  const withoutToday = logs.filter((l) => l.date !== todayKey);

  const merged: DayLog[] = [
    ...withoutToday,
    {
      date: todayKey,
      systemDesign: draft.systemDesign,
      dsaCount: draft.dsaCount,
      jsReact: draft.jsReact,
      jobsApplied: draft.jobsApplied,
    },
  ];

  return {
    systemDesignTotal: getSystemDesignTotal(merged),
    dsaTotal: getDsaTotal(merged),
    jsReactTotal: getJsReactTotal(merged),
    jobsTotal: getJobsTotal(merged),
    hadExisting: !!existing,
  };
}
