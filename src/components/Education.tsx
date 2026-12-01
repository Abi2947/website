import { motion } from "motion/react";
import { Award, GraduationCap } from "lucide-react";
import { certifications, education } from "../data/profile";
import { SectionHeader, TerminalCard } from "./SectionHeader";

export function Education() {
  return (
    <section id="education" className="relative overflow-hidden py-28">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950" />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeader command="cat education.json" title="Education{}" note="2017 – 2024" />

        <div className="grid gap-6 md:grid-cols-2">
          {education.map((edu, i) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <TerminalCard file={`education[${i}].json`} className="h-full">
                <div className="p-6 font-mono text-sm">
                  <GraduationCap className="mb-4 h-6 w-6 text-emerald-400" />
                  <p className="text-slate-500">{"{"}</p>
                  <div className="space-y-1 pl-4">
                    <p>
                      <span className="text-cyan-400">"degree"</span>:{" "}
                      <span className="text-emerald-400">"{edu.degree}"</span>,
                    </p>
                    <p>
                      <span className="text-cyan-400">"school"</span>:{" "}
                      <span className="text-emerald-400">"{edu.school}"</span>,
                    </p>
                    <p>
                      <span className="text-cyan-400">"period"</span>:{" "}
                      <span className="text-emerald-400">"{edu.period}"</span>
                    </p>
                  </div>
                  <p className="text-slate-500">{"}"}</p>
                </div>
              </TerminalCard>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-8"
        >
          <h3 className="mb-4 flex items-center gap-2 !text-lg font-mono text-slate-200">
            <Award className="h-5 w-5 text-emerald-400" /> certifications
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {certifications.map((c) => (
              <div
                key={c.name}
                className="flex items-center justify-between gap-4 rounded-xl border border-slate-800 bg-slate-900/50 px-5 py-4"
              >
                <div>
                  <p className="font-mono text-sm text-slate-100">{c.name}</p>
                  <p className="text-xs text-slate-500">{c.issuer}</p>
                </div>
                <span className="font-mono text-sm text-cyan-400">{c.year}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
