import { useState } from "react";
import { ResumeAnalysis } from "../types";
import { ScoreCard } from "./ScoreRing";
import SkillsPanel from "./SkillsPanel";
import FeedbackList from "./FeedbackList";
import CoverLetterTab from "./CoverLetterTab";
import InterviewQuestionsTab from "./InterviewQuestionsTab";
import RewriteTab from "./RewriteTab";

interface Props {
  data: ResumeAnalysis;
  file: File | null;
  jobDesc: string;
}

const TABS = ["Analysis", "Cover Letter", "Interview Prep", "Rewrite Bullets"] as const;
type Tab = (typeof TABS)[number];

const LEVEL_COLORS: Record<string, string> = {
  "Entry Level": "bg-slate-100 dark:bg-white/[0.06] text-slate-700 dark:text-slate-300",
  "Junior": "bg-blue-50 dark:bg-blue-500/10 text-blue-700 dark:text-blue-300",
  "Mid-Level": "bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300",
  "Senior": "bg-violet-50 dark:bg-violet-500/10 text-violet-700 dark:text-violet-300",
  "Lead": "bg-purple-50 dark:bg-purple-500/10 text-purple-700 dark:text-purple-300",
  "Principal": "bg-fuchsia-50 dark:bg-fuchsia-500/10 text-fuchsia-700 dark:text-fuchsia-300",
  "Executive": "bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-300",
};

const card = "rounded-2xl border border-gray-200/80 dark:border-white/[0.07] bg-white dark:bg-white/[0.03] shadow-sm";

export default function AnalysisResults({ data, file, jobDesc }: Props) {
  const [activeTab, setActiveTab] = useState<Tab>("Analysis");
  const levelClass = LEVEL_COLORS[data.experience_level] ?? LEVEL_COLORS["Entry Level"];

  return (
    <div className="animate-slide-up space-y-5 print-area">

      {/* Score header card */}
      <div className={`${card} p-6`}>
        <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1.5">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Analysis Complete</h2>
              <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${levelClass}`}>
                {data.experience_level}
              </span>
            </div>
            <p className="text-sm text-gray-500 dark:text-slate-400 leading-relaxed max-w-2xl">{data.summary}</p>
          </div>
          <button
            onClick={() => window.print()}
            className="no-print flex items-center gap-1.5 rounded-lg border border-gray-200 dark:border-white/[0.08]
              px-3 py-2 text-sm text-gray-600 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-white/[0.05] transition"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Export PDF
          </button>
        </div>

        <div className="flex flex-wrap justify-center gap-8 py-2">
          <ScoreCard score={data.overall_score} label="Overall Score" />
          <ScoreCard score={data.ats_score} label="ATS Score" color="#818cf8" />
          <ScoreCard score={data.skills.score} label="Skills Score" color="#34d399" />
          {data.job_match_score !== null && (
            <ScoreCard score={data.job_match_score} label="Job Match" color="#f59e0b" />
          )}
        </div>
      </div>

      {/* Tab nav */}
      <div className="no-print flex gap-1 rounded-xl border border-gray-200/80 dark:border-white/[0.07]
        bg-gray-100/80 dark:bg-white/[0.03] p-1">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 rounded-lg py-2 text-sm font-medium transition-all duration-150 ${
              activeTab === tab
                ? "bg-white dark:bg-white/[0.07] text-gray-900 dark:text-white shadow-sm"
                : "text-gray-500 dark:text-slate-500 hover:text-gray-800 dark:hover:text-slate-300"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {activeTab === "Analysis" && (
        <div className="space-y-4 animate-fade-in">
          {data.job_match_feedback && (
            <div className="rounded-2xl border border-amber-200/80 dark:border-amber-500/20
              bg-amber-50 dark:bg-amber-500/[0.07] p-5">
              <h3 className="mb-2 flex items-center gap-2 text-sm font-semibold text-amber-700 dark:text-amber-400">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round"
                    d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Job Match Feedback
              </h3>
              <p className="text-sm text-amber-800 dark:text-amber-200/80 leading-relaxed">{data.job_match_feedback}</p>
            </div>
          )}
          <FeedbackList strengths={data.strengths} weaknesses={data.weaknesses} suggestions={data.suggestions} />
          <SkillsPanel found={data.skills.found} missing={data.skills.missing} score={data.skills.score} />
          <div className={`${card} p-5`}>
            <h3 className="mb-3 text-sm font-semibold text-gray-900 dark:text-white">Detected Keywords</h3>
            <div className="flex flex-wrap gap-2">
              {data.keywords.map((kw) => (
                <span key={kw}
                  className="rounded-full border border-gray-200 dark:border-white/[0.08] bg-gray-50 dark:bg-white/[0.03]
                    px-3 py-1 text-xs text-gray-700 dark:text-slate-300">
                  {kw}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === "Cover Letter" && <div className="animate-fade-in"><CoverLetterTab file={file} initialJobDesc={jobDesc} /></div>}
      {activeTab === "Interview Prep" && <div className="animate-fade-in"><InterviewQuestionsTab file={file} initialJobDesc={jobDesc} /></div>}
      {activeTab === "Rewrite Bullets" && <div className="animate-fade-in"><RewriteTab weakBullets={data.weak_bullets ?? []} /></div>}
    </div>
  );
}
