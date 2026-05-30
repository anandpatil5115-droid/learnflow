import { ReactNode } from 'react';

type HabitCardProps = {
  icon: ReactNode;
  name: string;
  done: boolean;
  current: number;
  goal: number;
  percent: number;
  children: ReactNode;
};

export function HabitCard({
  icon,
  name,
  done,
  current,
  goal,
  percent,
  children,
}: HabitCardProps) {
  const clampedPct = Math.min(100, Math.max(0, percent));

  return (
    <article className="bg-card border border-border rounded-[10px] p-5">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-accent">{icon}</span>
          <h2 className="text-[14px] font-semibold text-primary">{name}</h2>
        </div>
        <span
          className={`text-[11px] font-medium px-2.5 py-0.5 rounded-full ${
            done
              ? 'bg-[#DCFCE7] text-success'
              : 'bg-page-bg text-muted'
          }`}
        >
          {done ? 'Done' : 'Pending'}
        </span>
      </div>

      <div className="w-full h-1 bg-page-bg rounded-full mb-2 overflow-hidden">
        <div
          className="h-full bg-accent rounded-full transition-all duration-300"
          style={{ width: `${clampedPct}%` }}
        />
      </div>

      <div className="flex items-center justify-between mb-4">
        <span className="text-[12px] text-muted">
          {current} / {goal}
        </span>
        <span className="text-[12px] font-semibold text-accent">
          {Math.round(clampedPct)}%
        </span>
      </div>

      {children}
    </article>
  );
}
