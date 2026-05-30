import { LayoutDashboard, History } from 'lucide-react';
import { View } from '../types';

type MobileNavProps = {
  activeView: View;
  onViewChange: (view: View) => void;
  currentDay: number;
  streak: number;
};

export function MobileNav({
  activeView,
  onViewChange,
  currentDay,
  streak,
}: MobileNavProps) {
  const links: { id: View; label: string; icon: typeof LayoutDashboard }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'history', label: 'History', icon: History },
  ];

  return (
    <div className="lg:hidden bg-card border-b border-border">
      <div className="flex items-center gap-2.5 px-4 py-3">
        <div className="w-7 h-7 rounded-[6px] bg-accent shrink-0" />
        <span className="text-[15px] font-semibold text-primary">Sprint</span>
        <span className="text-[10px] font-medium text-muted bg-page-bg px-2 py-0.5 rounded-full">
          15-Day
        </span>
        <div className="ml-auto text-right">
          <div className="text-[13px] font-semibold text-primary">Day {currentDay}</div>
          <div className="text-[11px] text-muted">🔥 {streak} streak</div>
        </div>
      </div>
      <nav className="flex gap-1 px-3 pb-3">
        {links.map(({ id, label, icon: Icon }) => {
          const active = activeView === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onViewChange(id)}
              className={`flex items-center gap-2 h-9 px-3 rounded-full text-[13px] font-medium transition-colors cursor-pointer ${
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
    </div>
  );
}
