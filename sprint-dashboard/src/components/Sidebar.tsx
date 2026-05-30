import { LayoutDashboard, History } from 'lucide-react';
import { View } from '../types';

type SidebarProps = {
  activeView: View;
  onViewChange: (view: View) => void;
  currentDay: number;
  streak: number;
};

export function Sidebar({ activeView, onViewChange, currentDay, streak }: SidebarProps) {
  const links: { id: View; label: string; icon: typeof LayoutDashboard }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'history', label: 'History', icon: History },
  ];

  return (
    <aside className="hidden lg:flex w-[240px] shrink-0 flex-col bg-card border-r border-border h-screen sticky top-0">
      <div className="p-5">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-[6px] bg-accent shrink-0" />
          <span className="text-[15px] font-semibold text-primary">Sprint</span>
          <span className="text-[10px] font-medium text-muted bg-page-bg px-2 py-0.5 rounded-full">
            15-Day
          </span>
        </div>
      </div>

      <div className="h-px bg-border mx-5" />

      <nav className="flex flex-col gap-0.5 px-3 py-4">
        {links.map(({ id, label, icon: Icon }) => {
          const active = activeView === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onViewChange(id)}
              className={`flex items-center gap-2.5 h-9 px-3 rounded-full text-[13px] font-medium transition-colors cursor-pointer ${
                active
                  ? 'bg-accent text-white'
                  : 'text-secondary hover:bg-page-bg'
              }`}
            >
              <Icon size={15} strokeWidth={1.75} />
              {label}
            </button>
          );
        })}
      </nav>

      <div className="mt-auto p-5">
        <div>
          <div className="text-[28px] font-semibold text-primary leading-none">
            Day {currentDay}
          </div>
          <div className="text-[11px] text-muted mt-1">of 15 days</div>
        </div>

        <div className="h-px bg-border my-4" />

        <div className="text-[13px] font-semibold text-primary">
          🔥 {streak} day streak
        </div>
      </div>
    </aside>
  );
}
