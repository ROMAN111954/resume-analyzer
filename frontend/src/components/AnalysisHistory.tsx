import { useEffect, useState } from "react";
import { HistoryEntry, ResumeAnalysis } from "../types";

interface Props {
  onClose: () => void;
  onSelect: (result: ResumeAnalysis) => void;
}

function scoreColor(score: number) {
  if (score >= 80) return "text-green-600 dark:text-green-400";
  if (score >= 60) return "text-amber-600 dark:text-amber-400";
  return "text-red-500 dark:text-red-400";
}

export default function AnalysisHistory({ onClose, onSelect }: Props) {
  const [entries, setEntries] = useState<HistoryEntry[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("resumeiq_history");
    if (saved) setEntries(JSON.parse(saved));
  }, []);

  function handleClear() {
    localStorage.removeItem("resumeiq_history");
    setEntries([]);
  }

  return (
    <>
      <div className="fixed inset-0 bg-black/40 dark:bg-black/60 z-40 no-print" onClick={onClose} />
      <aside className="fixed right-0 top-0 h-full w-80 bg-white dark:bg-slate-900 border-l border-gray-200 dark:border-slate-800 z-50 flex flex-col animate-slide-in-right no-print">
        <div className="flex items-center justify-between border-b border-gray-200 dark:border-slate-800 px-5 py-4">
          <h2 className="font-semibold text-gray-900 dark:text-white">Analysis History</h2>
          <button onClick={onClose} className="rounded-lg p-1.5 text-gray-400 hover:text-gray-700 dark:hover:text-white transition">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin">
          {entries.length === 0 ? (
            <p className="text-center text-sm text-gray-400 dark:text-slate-500 mt-12">No history yet. Analyze a resume to get started.</p>
          ) : (
            entries.map((entry) => (
              <button
                key={entry.id}
                onClick={() => { onSelect(entry.result); onClose(); }}
                className="w-full text-left rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50 dark:bg-slate-800/50
                  hover:border-indigo-300 dark:hover:border-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/20
                  p-4 transition-all duration-150"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-gray-900 dark:text-slate-100">{entry.filename}</p>
                    <p className="text-xs text-gray-400 dark:text-slate-500 mt-0.5">
                      {new Date(entry.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                    </p>
                  </div>
                  <span className={`shrink-0 text-lg font-bold ${scoreColor(entry.overall_score)}`}>
                    {entry.overall_score}
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-gray-500 dark:text-slate-400 line-clamp-2">{entry.result.experience_level}</p>
              </button>
            ))
          )}
        </div>

        {entries.length > 0 && (
          <div className="border-t border-gray-200 dark:border-slate-800 p-4">
            <button onClick={handleClear}
              className="w-full rounded-lg border border-red-200 dark:border-red-800/50 py-2 text-sm text-red-500 dark:text-red-400
                hover:bg-red-50 dark:hover:bg-red-950/20 transition">
              Clear History
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
