interface JobDescriptionProps {
  value: string;
  onChange: (value: string) => void;
}

export default function JobDescription({ value, onChange }: JobDescriptionProps) {
  return (
    <div className="flex flex-col gap-2">
      <label className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-slate-300">
        <svg className="h-4 w-4 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
        Job Description
        <span className="ml-1 rounded-full bg-gray-100 dark:bg-slate-700 px-2 py-0.5 text-xs text-gray-500 dark:text-slate-400">
          Optional
        </span>
      </label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={6}
        placeholder="Paste the job description here for a tailored match score and targeted feedback..."
        className="w-full resize-none rounded-xl border border-gray-200 dark:border-slate-700
          bg-white dark:bg-slate-900 px-4 py-3 text-sm text-gray-800 dark:text-slate-200
          placeholder-gray-400 dark:placeholder-slate-500 outline-none transition
          focus:border-indigo-400 dark:focus:border-indigo-500 focus:ring-2 focus:ring-indigo-400/20"
      />
      {value && (
        <p className="text-right text-xs text-gray-400 dark:text-slate-500">{value.length.toLocaleString()} characters</p>
      )}
    </div>
  );
}
