import { Download, FileText } from "lucide-react";
import { CV_FILENAME, CV_URL } from "../data/profile";

export function CvButtons({ onView }: { onView: () => void }) {
  return (
    <div className="flex flex-wrap gap-3">
      <button
        type="button"
        onClick={onView}
        className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-emerald-500 to-cyan-500 px-5 py-2.5 font-mono text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition-transform hover:scale-[1.03]"
      >
        <FileText className="h-4 w-4" />
        View CV
      </button>
      <a
        href={CV_URL}
        download={CV_FILENAME}
        className="flex items-center gap-2 rounded-lg border border-emerald-500/60 bg-slate-900/60 px-5 py-2.5 font-mono text-sm text-emerald-400 transition-colors hover:bg-emerald-500/10"
      >
        <Download className="h-4 w-4" />
        Download CV
      </a>
    </div>
  );
}
