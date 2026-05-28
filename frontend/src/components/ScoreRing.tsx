import { useEffect, useState } from "react";

function scoreColor(score: number): string {
  if (score >= 80) return "#22c55e";
  if (score >= 60) return "#f59e0b";
  return "#ef4444";
}

function useAnimatedScore(target: number, duration = 1200): number {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    let frame: number;
    const start = performance.now();

    function tick(now: number) {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 4);
      setCurrent(Math.round(eased * target));
      if (t < 1) frame = requestAnimationFrame(tick);
    }

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, duration]);

  return current;
}

interface ScoreCardProps {
  score: number;
  label: string;
  color?: string;
}

export function ScoreCard({ score, label, color }: ScoreCardProps) {
  const displayed = useAnimatedScore(score);
  const strokeColor = color ?? scoreColor(score);
  const size = 120;
  const radius = (size - 16) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (displayed / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative flex items-center justify-center">
        <svg width={size} height={size} className="-rotate-90">
          <circle
            cx={size / 2} cy={size / 2} r={radius}
            fill="none"
            stroke="currentColor"
            className="text-gray-200 dark:text-slate-800"
            strokeWidth={10}
          />
          <circle
            cx={size / 2} cy={size / 2} r={radius}
            fill="none"
            stroke={strokeColor}
            strokeWidth={10}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute flex flex-col items-center">
          <span className="text-2xl font-bold leading-none" style={{ color: strokeColor }}>
            {displayed}
          </span>
          <span className="text-[10px] text-gray-400 dark:text-slate-500">/100</span>
        </div>
      </div>
      <span className="text-sm font-medium text-gray-700 dark:text-slate-300 text-center">{label}</span>
    </div>
  );
}
