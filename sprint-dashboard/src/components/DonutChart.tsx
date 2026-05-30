import { useEffect, useRef } from 'react';
import { Chart as ChartJS, ArcElement, DoughnutController } from 'chart.js';

ChartJS.register(ArcElement, DoughnutController);

type DonutChartProps = {
  systemDesignPct: number;
  dsaPct: number;
  jsReactPct: number;
  jobsPct: number;
  overallPct: number;
};

const legendItems = [
  { key: 'systemDesign', label: 'System Design', color: '#4F46E5' },
  { key: 'dsa', label: 'DSA', color: '#16A34A' },
  { key: 'jsReact', label: 'JS/React', color: '#D97706' },
  { key: 'jobs', label: 'Jobs', color: '#DB2777' },
] as const;

export function DonutChart({
  systemDesignPct,
  dsaPct,
  jsReactPct,
  jobsPct,
  overallPct,
}: DonutChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chartRef = useRef<ChartJS<'doughnut'> | null>(null);

  const values = {
    systemDesign: Math.min(100, systemDesignPct),
    dsa: Math.min(100, dsaPct),
    jsReact: Math.min(100, jsReactPct),
    jobs: Math.min(100, jobsPct),
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    chartRef.current?.destroy();

    chartRef.current = new ChartJS(canvas, {
      type: 'doughnut',
      data: {
        labels: legendItems.map((l) => l.label),
        datasets: [
          {
            data: [
              values.systemDesign,
              values.dsa,
              values.jsReact,
              values.jobs,
            ],
            backgroundColor: legendItems.map((l) => l.color),
            borderWidth: 0,
            spacing: 2,
          },
        ],
      },
      options: {
        cutout: '72%',
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: { display: false },
          tooltip: { enabled: true },
        },
      },
    });

    return () => {
      chartRef.current?.destroy();
      chartRef.current = null;
    };
  }, [values.systemDesign, values.dsa, values.jsReact, values.jobs]);

  const pctMap: Record<string, number> = {
    systemDesign: values.systemDesign,
    dsa: values.dsa,
    jsReact: values.jsReact,
    jobs: values.jobs,
  };

  return (
    <section>
      <h3 className="text-[13px] font-medium text-secondary mb-4">Sprint Progress</h3>
      <div className="relative w-[220px] h-[220px] mx-auto">
        <canvas ref={canvasRef} />
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-[28px] font-semibold text-primary leading-none">
            {Math.round(overallPct)}%
          </span>
          <span className="text-[11px] text-muted mt-1">complete</span>
        </div>
      </div>
      <ul className="mt-5 flex flex-col gap-2.5">
        {legendItems.map((item) => (
          <li key={item.key} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span
                className="w-2.5 h-2.5 rounded-[2px] shrink-0"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-[12px] text-primary">{item.label}</span>
            </div>
            <span
              className="text-[12px] font-semibold"
              style={{ color: item.color }}
            >
              {Math.round(pctMap[item.key])}%
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
