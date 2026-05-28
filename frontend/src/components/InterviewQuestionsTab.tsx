import { useState } from "react";
import axios from "axios";
import { InterviewQuestion } from "../types";

interface Props {
  file: File | null;
  initialJobDesc: string;
}

const API_URL = "http://localhost:8000";

const CATEGORY_COLORS: Record<string, string> = {
  Behavioral: "bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800/60",
  Technical: "bg-violet-50 dark:bg-violet-950/40 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-800/60",
  Situational: "bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800/60",
  General: "bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-slate-300 border-gray-200 dark:border-slate-700",
};

export default function InterviewQuestionsTab({ file, initialJobDesc }: Props) {
  const [questions, setQuestions] = useState<InterviewQuestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [expanded, setExpanded] = useState<number | null>(null);

  async function generate() {
    if (!file) return;
    setLoading(true);
    setError("");
    setQuestions([]);
    try {
      const fd = new FormData();
      fd.append("resume", file);
      if (initialJobDesc.trim()) fd.append("job_description", initialJobDesc);
      const res = await axios.post<{ questions: InterviewQuestion[] }>(`${API_URL}/interview-questions`, fd);
      setQuestions(res.data.questions);
    } catch (e: any) {
      setError(e.response?.data?.detail ?? "Failed to generate questions. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (!file) {
    return (
      <div className="rounded-2xl border border-gray-200 dark:border-white/[0.07] bg-gray-50 dark:bg-white/[0.02] p-8 text-center">
        <p className="text-sm text-gray-500 dark:text-slate-400">Re-upload your resume to generate interview questions.</p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-gray-200 dark:border-white/[0.07] bg-gray-50 dark:bg-white/[0.02] px-4 py-3 text-sm text-gray-600 dark:text-slate-400">
        Generates 10 likely interview questions based on your resume
        {initialJobDesc ? " and job description" : ""}. Click a question to see an answer tip.
      </div>

      <button
        onClick={generate}
        disabled={loading}
        className="w-full rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white
          hover:bg-indigo-500 transition disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Predicting Questions...
          </span>
        ) : questions.length > 0 ? "Regenerate" : "Predict Interview Questions"}
      </button>

      {error && (
        <div className="rounded-lg border border-red-200 dark:border-red-800/50 bg-red-50 dark:bg-red-950/30 px-4 py-3 text-sm text-red-600 dark:text-red-300">
          {error}
        </div>
      )}

      {questions.length > 0 && (
        <div className="space-y-3">
          {questions.map((q, i) => (
            <div key={i}
              className="rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 overflow-hidden">
              <button
                onClick={() => setExpanded(expanded === i ? null : i)}
                className="flex w-full items-start gap-3 p-4 text-left"
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-100 dark:bg-indigo-900/50 text-xs font-bold text-indigo-600 dark:text-indigo-300">
                  {i + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${CATEGORY_COLORS[q.category] ?? CATEGORY_COLORS.General}`}>
                      {q.category}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-gray-800 dark:text-slate-200">{q.question}</p>
                </div>
                <svg className={`h-4 w-4 shrink-0 text-gray-400 transition-transform ${expanded === i ? "rotate-180" : ""}`}
                  fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {expanded === i && (
                <div className="border-t border-gray-100 dark:border-slate-800 bg-indigo-50 dark:bg-indigo-950/20 px-4 py-3">
                  <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 mb-1">Answer Tip</p>
                  <p className="text-sm text-gray-700 dark:text-slate-300">{q.tip}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
