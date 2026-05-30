export type DayLog = {
  date: string;
  systemDesign: boolean;
  dsaCount: number;
  jsReact: boolean;
  jsReactNote?: string;
  jobsApplied: number;
};

export type TrackerData = {
  logs: DayLog[];
  startDate: string;
};

export type DraftLog = {
  systemDesign: boolean;
  dsaCount: number;
  jsReact: boolean;
  jsReactNote: string;
  jobsApplied: number;
};

export type View = 'overview' | 'history';

export type ToastState = {
  message: string;
  variant: 'success' | 'info';
} | null;

export const STORAGE_KEY = 'sprint_v2';
export const SPRINT_DAYS = 15;

export const EMPTY_DRAFT: DraftLog = {
  systemDesign: false,
  dsaCount: 0,
  jsReact: false,
  jsReactNote: '',
  jobsApplied: 0,
};
