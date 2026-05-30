import { getMotivationMessage } from '../utils/helpers';

type MotivationStripProps = {
  overallPct: number;
};

export function MotivationStrip({ overallPct }: MotivationStripProps) {
  return (
    <div className="bg-page-bg border border-border rounded-[10px] px-4 py-3 mt-6">
      <p className="text-[13px] font-medium text-primary leading-snug">
        {getMotivationMessage(overallPct)}
      </p>
    </div>
  );
}
