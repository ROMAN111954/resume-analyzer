import { useState } from "react";
import axios from "axios";
import { RewriteSuggestion } from "../types";

interface Props {
  weakBullets: string[];
}

const API_URL = "http://localhost:8000";

export default function RewriteTab({ weakBullets }: Props) {
  const [bullets, setBullets] = useState<string>(weakBullets.join("\n"));
  const [suggestions, setSuggestions] = useState<RewriteSuggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function rewrite() {
    if (!bullets.trim()) return;
    setLoading(true);
    setError("");
    setSuggestions([]);
    try {
      const fd = new FormData();
      fd.append("bullets", bullets);
      const res = await axios.post<{ suggestions: RewriteSuggestion[] }>(`${API_URL}/rewrite`, fd);
      setSuggestions(res.data.suggestions);
    } catch (e: any) {
      setError(e.response?.data?.detail ?? "Rewrite failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-5">
      {weakBullets.length > 0 && (
        <div className="flex items-start gap-3 rounded-xl border border-amber-200/80 dark:border-amber-500/20
          bg-amber-50 dark:bg-amber-500/[0.07] px-4 py-3">
          <svg className="h-4 w-4 mt-0.5 shrink-0 text-amber-600 dark:text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-sm text-amber-800 dark:text-amber-200/80">
            We found <strong>{weakBullets.length} weak bullet points</strong> in your resume that are hurting your score. They've been pre-filled below — click <strong>Rewrite Bullets</strong> to improve them.
          </p>
        </div>
      )}

      <div>
        <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-slate-300">
          Bullet Points to Rewrite
        </label>
        <textarea
          value={bullets}
          onChange={(e) => setBullets(e.target.value)}
          rows={8}
          placeholder={"Responsible for managing team projects\nWorked on improving system performance\nHelped with customer support tasks"}
          className="w-full resize-none rounded-xl border border-gray-200 dark:border-white/[0.08]
            bg-white dark:bg-white/[0.03] px-4 py-3 text-sm text-gray-800 dark:text-slate-200
            placeholder-gray-400 dark:placeholder-slate-500 outline-none transition
            focus:border-indigo-400 dark:focus:border-indigo-500 focus:ring-2 focus:ring-indigo-400/20"
        />
        <p className="mt-1.5 text-xs text-gray-400 dark:text-slate-500">One bullet point per line. Edit or add your own.</p>
      </div>

      <button
        onClick={rewrite}
        disabled={!bullets.trim() || loading}
        className="w-full rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white
          hover:bg-indigo-500 transition disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Rewriting…
          </span>
        ) : "Rewrite Bullets"}
      </button>

      {error && (
        <div className="rounded-lg border border-red-200 dark:border-red-500/30 bg-red-50 dark:bg-red-500/10 px-4 py-3 text-sm text-red-600 dark:text-red-300">
          {error}
        </div>
      )}

      {suggestions.length > 0 && (
        <div className="space-y-4">
          {suggestions.map((s, i) => (
            <div key={i} className="rounded-2xl border border-gray-200/80 dark:border-white/[0.07] overflow-hidden">
              <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200 dark:divide-white/[0.07]">
                <div className="bg-red-50 dark:bg-red-500/[0.05] p-4">
                  <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-red-500 dark:text-red-400">Before</p>
                  <p className="text-sm text-gray-700 dark:text-slate-400 leading-relaxed">{s.original}</p>
                </div>
                <div className="bg-emerald-50 dark:bg-emerald-500/[0.05] p-4">
                  <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">After</p>
                  <p className="text-sm font-medium text-gray-900 dark:text-slate-200 leading-relaxed">{s.rewritten}</p>
                </div>
              </div>
              <div className="border-t border-gray-200 dark:border-white/[0.07] bg-gray-50 dark:bg-white/[0.02] px-4 py-2.5">
                <p className="text-xs text-gray-500 dark:text-slate-500">
                  <span className="font-semibold text-indigo-600 dark:text-indigo-400">Improvement: </span>
                  {s.improvement}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
