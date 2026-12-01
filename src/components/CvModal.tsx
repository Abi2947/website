import { useEffect, useRef } from "react";
import { Download, ExternalLink, X } from "lucide-react";
import { CV_FILENAME, CV_URL } from "../data/profile";

export function CvModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab" || !panelRef.current) return;
      // Keep Tab inside the dialog.
      const items = panelRef.current.querySelectorAll<HTMLElement>("a[href], button");
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      opener?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/80 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Curriculum vitae"
    >
      <div
        ref={panelRef}
        className="flex h-full max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-slate-700 bg-slate-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-700 bg-slate-800/60 px-4 py-3">
          <div className="hidden gap-1.5 sm:flex">
            <div className="h-3 w-3 rounded-full bg-red-500" />
            <div className="h-3 w-3 rounded-full bg-yellow-500" />
            <div className="h-3 w-3 rounded-full bg-emerald-500" />
          </div>
          <span className="truncate font-mono text-xs text-slate-400">~/cv/{CV_FILENAME}</span>
          <div className="ml-auto flex items-center gap-2">
            <a
              href={CV_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 rounded-md border border-slate-700 px-2.5 py-1.5 font-mono text-xs text-slate-300 transition-colors hover:border-cyan-500 hover:text-cyan-400"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Open</span>
            </a>
            <a
              href={CV_URL}
              download={CV_FILENAME}
              className="flex items-center gap-1.5 rounded-md border border-emerald-500/50 bg-emerald-500/10 px-2.5 py-1.5 font-mono text-xs text-emerald-400 transition-colors hover:bg-emerald-500/20"
            >
              <Download className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Download</span>
            </a>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close CV"
              className="rounded-md p-1.5 text-slate-400 transition-colors hover:bg-slate-700 hover:text-slate-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Many mobile browsers can't embed PDFs; the fallback text inside
            <object> shows there, pointing at Open / Download. */}
        <object data={CV_URL} type="application/pdf" className="h-full w-full flex-1 bg-slate-800">
          <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center font-mono text-sm text-slate-400">
            <p>
              <span className="text-emerald-400">// </span>This browser can't preview PDFs inline.
            </p>
            <div className="flex gap-3">
              <a
                href={CV_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-slate-600 px-4 py-2 text-slate-200 hover:border-cyan-500 hover:text-cyan-400"
              >
                Open CV
              </a>
              <a
                href={CV_URL}
                download={CV_FILENAME}
                className="rounded-lg border border-emerald-500/50 bg-emerald-500/10 px-4 py-2 text-emerald-400 hover:bg-emerald-500/20"
              >
                Download CV
              </a>
            </div>
          </div>
        </object>
      </div>
    </div>
  );
}
