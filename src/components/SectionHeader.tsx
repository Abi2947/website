import { motion } from "motion/react";
import { Terminal } from "lucide-react";

export function SectionHeader({ command, title, note }: { command: string; title: string; note?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="mb-14 text-center"
    >
      <div className="mb-4 flex items-center justify-center gap-2">
        <Terminal className="h-4 w-4 text-emerald-400" />
        <span className="font-mono text-sm tracking-wider text-emerald-400">$ {command}</span>
      </div>
      <h2>
        <span className="bg-gradient-to-r from-emerald-400 to-cyan-500 bg-clip-text font-mono text-transparent">
          {title}
        </span>
      </h2>
      {note && (
        <p className="mt-4 font-mono text-sm text-slate-400">
          <span className="text-emerald-400">// </span>
          {note}
        </p>
      )}
    </motion.div>
  );
}

/** Terminal window chrome (traffic lights + file name) around any content. */
export function TerminalCard({
  file,
  children,
  className = "",
}: {
  file: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`overflow-hidden rounded-xl border border-slate-800 bg-slate-900/50 backdrop-blur-sm ${className}`}>
      <div className="flex items-center gap-2 border-b border-slate-700 bg-slate-800/50 px-4 py-3">
        <div className="flex gap-1.5">
          <div className="h-3 w-3 rounded-full bg-red-500" />
          <div className="h-3 w-3 rounded-full bg-yellow-500" />
          <div className="h-3 w-3 rounded-full bg-emerald-500" />
        </div>
        <span className="ml-2 font-mono text-xs text-slate-500">{file}</span>
      </div>
      {children}
    </div>
  );
}
