import { useState } from "react";
import axios from "axios";

interface Props {
  file: File | null;
  initialJobDesc: string;
}

const API_URL = "http://localhost:8000";

export default function CoverLetterTab({ file, initialJobDesc }: Props) {
  const [jobDesc, setJobDesc] = useState(initialJobDesc);
  const [letter, setLetter] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  async function generate() {
    if (!file || !jobDesc.trim()) return;
    setLoading(true);
    setError("");
    setLetter("");
    try {
      const fd = new FormData();
      fd.append("resume", file);
      fd.append("job_description", jobDesc);
      const res = await axios.post<{ cover_letter: string }>(`${API_URL}/cover-letter`, fd);
      setLetter(res.data.cover_letter);
    } catch (e: any) {
      setError(e.response?.data?.detail ?? "Generation failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function copy() {
    navigator.clipboard.writeText(letter);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="space-y-5">
      <div>
        <label className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-slate-300">
          Job Description
          <span className="rounded-full bg-red-100 dark:bg-red-500/10 px-2 py-0.5 text-xs font-medium text-red-500 dark:text-red-400">Required</span>
        </label>
        <textarea
          value={jobDesc}
          onChange={(e) => setJobDesc(e.target.value)}
          rows={5}
          placeholder="Paste the job description to generate a tailored cover letter..."
          className="w-full resize-none rounded-xl border border-gray-200 dark:border-slate-700
            bg-white dark:bg-slate-900 px-4 py-3 text-sm text-gray-800 dark:text-slate-200
            placeholder-gray-400 dark:placeholder-slate-500 outline-none transition
            focus:border-indigo-400 dark:focus:border-indigo-500 focus:ring-2 focus:ring-indigo-400/20"
        />
      </div>

      <button
        onClick={generate}
        disabled={!file || !jobDesc.trim() || loading}
        className="w-full rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white
          hover:bg-indigo-500 transition disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Generating...
          </span>
        ) : "Generate Cover Letter"}
      </button>

      {error && (
        <div className="rounded-lg border border-red-200 dark:border-red-800/50 bg-red-50 dark:bg-red-950/30 px-4 py-3 text-sm text-red-600 dark:text-red-300">
          {error}
        </div>
      )}

      {letter && (
        <div className="rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50 dark:bg-slate-900/60">
          <div className="flex items-center justify-between border-b border-gray-200 dark:border-slate-800 px-5 py-3">
            <span className="text-sm font-medium text-gray-700 dark:text-slate-300">Cover Letter</span>
            <button onClick={copy}
              className="flex items-center gap-1.5 rounded-lg border border-gray-200 dark:border-slate-700
                px-3 py-1.5 text-xs font-medium text-gray-600 dark:text-slate-300
                hover:bg-gray-100 dark:hover:bg-slate-800 transition">
              {copied ? (
                <><svg className="h-3.5 w-3.5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>Copied!</>
              ) : (
                <><svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>Copy</>
              )}
            </button>
          </div>
          <pre className="whitespace-pre-wrap px-5 py-4 text-sm text-gray-800 dark:text-slate-200 font-sans leading-relaxed">
            {letter}
          </pre>
        </div>
      )}
    </div>
  );
}
