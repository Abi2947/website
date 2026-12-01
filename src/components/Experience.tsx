import { motion } from "motion/react";
import { GitCommit } from "lucide-react";
import { experience } from "../data/profile";
import { SectionHeader } from "./SectionHeader";

export function Experience() {
  return (
    <section id="experience" className="relative overflow-hidden py-28">
      <div className="absolute inset-0 bg-slate-950" />
      <div className="absolute bottom-20 left-0 h-96 w-96 rounded-full bg-cyan-500/5 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeader command="git log --career" title="Experience[]" note="Where I've shipped code" />

        <ol className="relative border-l border-slate-800 pl-6 sm:pl-10">
          {experience.map((job, i) => (
            <motion.li
              key={job.role + job.org}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative mb-10 last:mb-0"
            >
              <span
                className={`absolute top-1.5 -left-[33px] flex h-5 w-5 items-center justify-center rounded-full border sm:-left-[49px] ${
                  job.current ? "border-emerald-400 bg-emerald-500/20" : "border-slate-600 bg-slate-900"
                }`}
              >
                <GitCommit className={`h-3 w-3 ${job.current ? "text-emerald-400" : "text-slate-500"}`} />
              </span>

              <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-5 transition-colors hover:border-emerald-500/40 sm:p-6">
                <div className="mb-1 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs">
                  <span className="text-yellow-400">commit {(0xa1f3c + i * 0x1b7).toString(16)}</span>
                  {job.current && (
                    <span className="rounded border border-emerald-500/40 bg-emerald-500/10 px-1.5 py-0.5 text-emerald-400">
                      HEAD → current
                    </span>
                  )}
                  <span className="text-slate-500">{job.type}</span>
                </div>
                <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="!text-lg font-mono text-slate-100 sm:!text-xl">{job.role}</h3>
                  <span className="font-mono text-sm text-cyan-400">{job.period}</span>
                </div>
                <p className="mb-4 font-mono text-sm text-emerald-400">@ {job.org}</p>
                <ul className="space-y-2">
                  {job.points.map((point) => (
                    <li key={point} className="flex gap-2 text-sm leading-relaxed text-slate-300">
                      <span className="mt-0.5 font-mono text-emerald-400">+</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                {job.fullStack && (
                  <details className="group/stack mt-4 rounded-lg border border-slate-800 bg-slate-950/60">
                    <summary className="cursor-pointer list-none px-4 py-3 font-mono text-xs text-cyan-400 select-none hover:text-cyan-300">
                      <span className="mr-2 inline-block transition-transform group-open/stack:rotate-90">▸</span>
                      cat nest-sms/package.json --full-stack
                    </summary>
                    <div className="space-y-3 border-t border-slate-800 px-4 py-4 font-mono text-xs">
                      {job.fullStack.map((layer) => (
                        <div key={layer.layer}>
                          <p className="mb-2 text-purple-400">"{layer.layer}":</p>
                          <div className="flex flex-wrap gap-1.5 pl-3">
                            {layer.items.map((item) => (
                              <span
                                key={item}
                                className="rounded border border-slate-700 bg-slate-800/50 px-2 py-0.5 text-emerald-400"
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </details>
                )}
                {job.stack && (
                  <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-800 pt-4">
                    {job.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded border border-slate-700 bg-slate-800/50 px-2 py-1 font-mono text-xs text-emerald-400"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
