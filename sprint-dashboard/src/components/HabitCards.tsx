import { BookOpen, Code2, Layers, Briefcase } from 'lucide-react';
import { DraftLog } from '../types';
import { getDsaPace, PaceStatus } from '../utils/helpers';
import { HabitCard } from './HabitCard';

type HabitCardsProps = {
  draft: DraftLog;
  onDraftChange: (patch: Partial<DraftLog>) => void;
  systemDesignTotal: number;
  dsaTotal: number;
  jsReactTotal: number;
  jobsTotal: number;
  currentDay: number;
  jobsTouched: boolean;
  onJobsTouched: () => void;
};

const paceStyles: Record<PaceStatus, string> = {
  'On track': 'bg-[#DCFCE7] text-success',
  Behind: 'bg-[#FEE2E2] text-danger',
  Ahead: 'bg-[#FEF3C7] text-warning',
};

export function HabitCards({
  draft,
  onDraftChange,
  systemDesignTotal,
  dsaTotal,
  jsReactTotal,
  jobsTotal,
  currentDay,
  jobsTouched,
  onJobsTouched,
}: HabitCardsProps) {
  const dailyDsaNeeded = Math.ceil((100 - dsaTotal) / Math.max(1, 15 - currentDay + 1));
  const pace = getDsaPace(dsaTotal, currentDay);

  return (
    <div className="flex flex-col gap-3 p-5">
      <HabitCard
        icon={<BookOpen size={16} strokeWidth={1.75} />}
        name="Read System Design"
        done={draft.systemDesign}
        current={systemDesignTotal}
        goal={15}
        percent={(systemDesignTotal / 15) * 100}
      >
        <label className="flex items-center gap-2.5 h-9 cursor-pointer">
          <input
            type="checkbox"
            checked={draft.systemDesign}
            onChange={(e) => onDraftChange({ systemDesign: e.target.checked })}
            className="peer sr-only"
          />
          <span className="w-4 h-4 rounded-[4px] border border-border bg-input-bg flex items-center justify-center peer-checked:bg-accent peer-checked:border-accent transition-colors">
            {draft.systemDesign && (
              <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                <path
                  d="M1 4L3.5 6.5L9 1"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </span>
          <span className="text-[13px] text-secondary">Mark as read today</span>
        </label>
      </HabitCard>

      <HabitCard
        icon={<Code2 size={16} strokeWidth={1.75} />}
        name="DSA Practice"
        done={draft.dsaCount >= 7}
        current={dsaTotal}
        goal={100}
        percent={(dsaTotal / 100) * 100}
      >
        <div className="flex items-center gap-2 flex-wrap">
          <input
            type="number"
            min={0}
            value={draft.dsaCount || ''}
            placeholder="0"
            onChange={(e) =>
              onDraftChange({ dsaCount: Math.max(0, Number(e.target.value) || 0) })
            }
            className="h-9 w-20 max-w-[80px] px-3 text-right text-[13px] bg-input-bg border border-border rounded-[6px] outline-none focus:border-accent"
          />
          <span className="text-[13px] text-secondary">Questions solved today</span>
          <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${paceStyles[pace]}`}>
            {pace}
          </span>
        </div>
        <p className="text-[11px] text-muted mt-2">
          Need {dailyDsaNeeded}/day to finish on time
        </p>
      </HabitCard>

      <HabitCard
        icon={<Layers size={16} strokeWidth={1.75} />}
        name="JavaScript & React"
        done={draft.jsReact}
        current={jsReactTotal}
        goal={15}
        percent={(jsReactTotal / 15) * 100}
      >
        <div className="flex flex-col gap-2">
          <label className="flex items-center gap-2.5 h-9 cursor-pointer">
            <input
              type="checkbox"
              checked={draft.jsReact}
              onChange={(e) => onDraftChange({ jsReact: e.target.checked })}
              className="peer sr-only"
            />
            <span className="w-4 h-4 rounded-[4px] border border-border bg-input-bg flex items-center justify-center peer-checked:bg-accent peer-checked:border-accent transition-colors">
              {draft.jsReact && (
                <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                  <path
                    d="M1 4L3.5 6.5L9 1"
                    stroke="white"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </span>
            <span className="text-[13px] text-secondary">Practiced today</span>
          </label>
          {draft.jsReact && (
            <input
              type="text"
              value={draft.jsReactNote}
              onChange={(e) => onDraftChange({ jsReactNote: e.target.value })}
              placeholder="What did you practice?"
              className="h-9 w-full px-3 text-[13px] bg-input-bg border border-border rounded-[6px] outline-none focus:border-accent placeholder:text-muted"
            />
          )}
        </div>
      </HabitCard>

      <HabitCard
        icon={<Briefcase size={16} strokeWidth={1.75} />}
        name="Job Applications"
        done={draft.jobsApplied >= 3}
        current={jobsTotal}
        goal={45}
        percent={(jobsTotal / 45) * 100}
      >
        <div className="flex items-center gap-2 flex-wrap">
          <input
            type="number"
            min={0}
            value={draft.jobsApplied || ''}
            placeholder="0"
            onChange={(e) => {
              onJobsTouched();
              onDraftChange({ jobsApplied: Math.max(0, Number(e.target.value) || 0) });
            }}
            className="h-9 w-20 max-w-[80px] px-3 text-right text-[13px] bg-input-bg border border-border rounded-[6px] outline-none focus:border-accent"
          />
          <span className="text-[13px] text-secondary">Jobs applied today</span>
          {jobsTouched && draft.jobsApplied < 3 && (
            <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-[#FEF3C7] text-warning">
              Below 3 target
            </span>
          )}
        </div>
      </HabitCard>
    </div>
  );
}
