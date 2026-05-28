import { useState } from "react";
import axios, { AxiosError } from "axios";
import FileUpload from "./components/FileUpload";
import JobDescription from "./components/JobDescription";
import AnalysisResults from "./components/AnalysisResults";
import AnalysisHistory from "./components/AnalysisHistory";
import Logo from "./components/Logo";
import { ResumeAnalysis, HistoryEntry } from "./types";

const API_URL = "http://localhost:8000";
type Status = "idle" | "loading" | "done" | "error";

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-gray-200/80 dark:border-white/[0.06] bg-white dark:bg-white/[0.03] p-5 text-center transition hover:border-indigo-200 dark:hover:border-indigo-500/30 hover:shadow-sm">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
        {icon}
      </div>
      <div>
        <p className="text-sm font-semibold text-gray-900 dark:text-white">{title}</p>
        <p className="mt-0.5 text-xs text-gray-500 dark:text-slate-500">{desc}</p>
      </div>
    </div>
  );
}

export default function App() {
  const [file, setFile] = useState<File | null>(null);
  const [jobDesc, setJobDesc] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [result, setResult] = useState<ResumeAnalysis | null>(null);
  const [error, setError] = useState("");
  const [showHistory, setShowHistory] = useState(false);

  async function handleAnalyze() {
    if (!file) return;
    setStatus("loading");
    setError("");
    setResult(null);

    const formData = new FormData();
    formData.append("resume", file);
    if (jobDesc.trim()) formData.append("job_description", jobDesc.trim());

    try {
      const res = await axios.post<ResumeAnalysis>(`${API_URL}/analyze`, formData);
      setResult(res.data);
      setStatus("done");

      const entry: HistoryEntry = {
        id: Date.now().toString(),
        filename: file.name,
        date: new Date().toISOString(),
        overall_score: res.data.overall_score,
        result: res.data,
      };
      const prev = JSON.parse(localStorage.getItem("resumeiq_history") || "[]");
      localStorage.setItem("resumeiq_history", JSON.stringify([entry, ...prev].slice(0, 10)));
    } catch (err) {
      const axiosErr = err as AxiosError<{ detail: string }>;
      setError(axiosErr.response?.data?.detail ?? "Something went wrong. Please try again.");
      setStatus("error");
    }
  }

  function handleReset() {
    setFile(null);
    setJobDesc("");
    setResult(null);
    setStatus("idle");
    setError("");
  }

  return (
    <div className="min-h-screen bg-[#f7f7f8] dark:bg-[#0d0d0f] transition-colors duration-300">
      {/* Header */}
      <header className="no-print sticky top-0 z-30 border-b border-gray-200/70 dark:border-white/[0.06] bg-white/80 dark:bg-[#0d0d0f]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3.5">
          {/* Logo + Name */}
          <div className="flex items-center gap-3">
            <Logo size={38} />
            <div className="leading-tight">
              <p className="text-[15px] font-bold tracking-tight text-gray-900 dark:text-white">ResumeIQ</p>
              <p className="text-[11px] text-gray-400 dark:text-slate-500">Professional Resume Analysis</p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {result && (
              <button
                onClick={handleReset}
                className="rounded-lg px-3.5 py-2 text-sm font-medium text-gray-600 dark:text-slate-300
                  hover:bg-gray-100 dark:hover:bg-white/[0.06] transition"
              >
                New Analysis
              </button>
            )}
            <button
              onClick={() => setShowHistory(true)}
              className="flex items-center gap-1.5 rounded-lg border border-gray-200 dark:border-white/[0.08]
                px-3.5 py-2 text-sm font-medium text-gray-600 dark:text-slate-300
                hover:bg-gray-100 dark:hover:bg-white/[0.06] transition"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              History
            </button>
          </div>
        </div>
      </header>

      {showHistory && (
        <AnalysisHistory
          onClose={() => setShowHistory(false)}
          onSelect={(r) => { setResult(r); setStatus("done"); setShowHistory(false); }}
        />
      )}

      <main className="mx-auto max-w-5xl px-6 py-12">
        {!result ? (
          <div className="mx-auto max-w-xl">
            {/* Hero */}
            <div className="mb-10 text-center">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-200 dark:border-indigo-500/30
                bg-indigo-50 dark:bg-indigo-500/10 px-4 py-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 animate-pulse" />
                <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 tracking-wide uppercase">
                  AI-Powered Analysis
                </span>
              </div>
              <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white leading-tight">
                Get Expert Feedback<br />on Your Resume
              </h1>
              <p className="mt-3 text-[15px] text-gray-500 dark:text-slate-400 leading-relaxed">
                Upload your resume and receive a detailed report including ATS scoring,
                skills evaluation, and actionable suggestions to land more interviews.
              </p>
            </div>

            {/* Upload card */}
            <div className="rounded-2xl border border-gray-200/80 dark:border-white/[0.07] bg-white dark:bg-white/[0.03] shadow-sm p-6 space-y-5">
              <div>
                <p className="mb-2 text-sm font-semibold text-gray-700 dark:text-slate-300">
                  Resume <span className="text-red-500">*</span>
                </p>
                <FileUpload file={file} onFile={setFile} />
              </div>

              <JobDescription value={jobDesc} onChange={setJobDesc} />

              {error && (
                <div className="flex gap-3 rounded-xl border border-red-200 dark:border-red-500/30
                  bg-red-50 dark:bg-red-500/10 px-4 py-3">
                  <svg className="h-4 w-4 mt-0.5 shrink-0 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
                  </svg>
                  <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
                </div>
              )}

              <button
                onClick={handleAnalyze}
                disabled={!file || status === "loading"}
                className="w-full rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white
                  hover:bg-indigo-500 active:bg-indigo-700 transition-colors
                  focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2
                  dark:focus:ring-offset-[#0d0d0f] disabled:cursor-not-allowed disabled:opacity-40"
              >
                {status === "loading" ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Analyzing Resume…
                  </span>
                ) : (
                  "Analyze Resume"
                )}
              </button>
            </div>

            {/* Feature cards */}
            <div className="mt-8 grid grid-cols-3 gap-3">
              <FeatureCard
                title="ATS Score"
                desc="Keyword optimization check"
                icon={
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <circle cx="12" cy="12" r="10" />
                    <circle cx="12" cy="12" r="6" />
                    <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
                  </svg>
                }
              />
              <FeatureCard
                title="Smart Feedback"
                desc="Actionable improvements"
                icon={
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                }
              />
              <FeatureCard
                title="Job Matching"
                desc="Tailored role analysis"
                icon={
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                }
              />
            </div>
          </div>
        ) : (
          <AnalysisResults data={result} file={file} jobDesc={jobDesc} />
        )}
      </main>
    </div>
  );
}
