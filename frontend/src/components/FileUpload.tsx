import { useRef, useState, DragEvent, ChangeEvent } from "react";

interface FileUploadProps {
  onFile: (file: File) => void;
  file: File | null;
}

export default function FileUpload({ onFile, file }: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  function handleDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setDragging(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped) onFile(dropped);
  }

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const selected = e.target.files?.[0];
    if (selected) onFile(selected);
  }

  return (
    <div
      onClick={() => inputRef.current?.click()}
      onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      className={`
        relative cursor-pointer rounded-xl border-2 border-dashed p-8 text-center
        transition-all duration-200 select-none
        ${dragging
          ? "border-indigo-400 bg-indigo-50 dark:bg-indigo-500/[0.07]"
          : file
            ? "border-emerald-400 bg-emerald-50 dark:bg-emerald-500/[0.07]"
            : "border-gray-200 dark:border-white/[0.08] bg-gray-50/50 dark:bg-white/[0.02] hover:border-gray-300 dark:hover:border-white/[0.14] hover:bg-gray-100/50 dark:hover:bg-white/[0.04]"
        }
      `}
    >
      <input ref={inputRef} type="file" accept=".pdf,.docx,.doc,.txt" className="hidden" onChange={handleChange} />

      {file ? (
        <div className="flex flex-col items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-500/20">
            <svg className="h-6 w-6 text-emerald-600 dark:text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <p className="font-semibold text-emerald-700 dark:text-emerald-400">{file.name}</p>
            <p className="text-sm text-gray-400 dark:text-slate-500">{(file.size / 1024).toFixed(1)} KB · Click to change</p>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 dark:bg-white/[0.05]">
            <svg className="h-6 w-6 text-gray-400 dark:text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <div>
            <p className="font-semibold text-gray-700 dark:text-slate-300">Drop your resume here</p>
            <p className="text-sm text-gray-400 dark:text-slate-500">or click to browse · PDF, DOCX, TXT · Max 10 MB</p>
          </div>
        </div>
      )}
    </div>
  );
}
