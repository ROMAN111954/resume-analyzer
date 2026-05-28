interface SkillsPanelProps {
  found: string[];
  missing: string[];
  score: number;
}

export default function SkillsPanel({ found, missing, score }: SkillsPanelProps) {
  return (
    <div className="rounded-2xl border border-gray-200/80 dark:border-white/[0.07] bg-white dark:bg-white/[0.03] shadow-sm p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Skills Analysis</h3>
        <span className="rounded-full bg-indigo-50 dark:bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-600 dark:text-indigo-300">
          {score}/100
        </span>
      </div>

      <div className="mb-5">
        <p className="mb-2.5 text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          Found ({found.length})
        </p>
        <div className="flex flex-wrap gap-2">
          {found.map((skill) => (
            <span key={skill}
              className="rounded-full border border-emerald-200 dark:border-emerald-500/20
                bg-emerald-50 dark:bg-emerald-500/[0.07] px-3 py-1 text-xs text-emerald-700 dark:text-emerald-300">
              {skill}
            </span>
          ))}
        </div>
      </div>

      {missing.length > 0 && (
        <div>
          <p className="mb-2.5 text-[11px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
            Recommended to Add ({missing.length})
          </p>
          <div className="flex flex-wrap gap-2">
            {missing.map((skill) => (
              <span key={skill}
                className="rounded-full border border-amber-200 dark:border-amber-500/20
                  bg-amber-50 dark:bg-amber-500/[0.07] px-3 py-1 text-xs text-amber-700 dark:text-amber-300">
                + {skill}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
