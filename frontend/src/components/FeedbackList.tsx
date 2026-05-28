import { ReactNode } from "react";

const card = "rounded-2xl border border-gray-200/80 dark:border-white/[0.07] bg-white dark:bg-white/[0.03] shadow-sm p-5";

function Section({ title, items, icon, colorClass }: {
  title: string; items: string[]; icon: ReactNode; colorClass: string;
}) {
  return (
    <div className={card}>
      <h3 className={`mb-3 flex items-center gap-2 text-sm font-semibold ${colorClass}`}>
        {icon}{title}
      </h3>
      <ul className="space-y-2.5">
        {items.map((item, i) => (
          <li key={i} className="flex gap-2.5 text-sm text-gray-700 dark:text-slate-400 leading-relaxed">
            <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${colorClass.replace("text-", "bg-").split(" ")[0]}`} />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function FeedbackList({ strengths, weaknesses, suggestions }: {
  strengths: string[]; weaknesses: string[]; suggestions: string[];
}) {
  const check = <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>;
  const warn = <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" /></svg>;
  const bulb = <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>;

  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Section title="Strengths" items={strengths} colorClass="text-emerald-600 dark:text-emerald-400" icon={check} />
      <Section title="Weaknesses" items={weaknesses} colorClass="text-red-500 dark:text-red-400" icon={warn} />
      <Section title="Suggestions" items={suggestions} colorClass="text-indigo-600 dark:text-indigo-400" icon={bulb} />
    </div>
  );
}
