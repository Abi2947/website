import { motion } from "motion/react";
import { Bug, Code2, Database, Server } from "lucide-react";
import { profile, skills } from "../data/profile";
import { SectionHeader, TerminalCard } from "./SectionHeader";

const ROLES = [
  { icon: Code2, label: "Full Stack Developer", fn: "build()", stack: ["React", "Next.js", "Node.js"] },
  { icon: Server, label: "Backend & APIs", fn: "serve()", stack: ["Express", "REST", "Socket.io", "BullMQ"] },
  { icon: Database, label: "Databases", fn: "query()", stack: ["PostgreSQL", "MySQL", "MongoDB", "Prisma", "Redis"] },
  { icon: Bug, label: "QA Engineer", fn: "test()", stack: ["Playwright", "Vitest", "Regression", "API testing"] },
];

export function About() {
  return (
    <section id="about" className="relative overflow-hidden py-28">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950" />
      <div className="absolute top-40 right-0 h-96 w-96 rounded-full bg-emerald-500/5 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader command="cat about.md" title="<About />" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto mb-16 max-w-4xl"
        >
          <TerminalCard file="README.md">
            <div className="space-y-4 p-6 font-mono text-sm sm:p-8">
              <p className="text-emerald-400"># {profile.name}</p>
              <p className="leading-relaxed text-slate-300">{profile.summary}</p>
              <p className="leading-relaxed text-slate-300">
                Computer Engineering graduate (Sagarmatha Engineering College, TU), currently working as a{" "}
                <span className="text-cyan-400">Full Stack Developer &amp; QA</span> at{" "}
                <span className="text-cyan-400">Nest Nepal</span>, and freelancing on e-commerce, POS and ERP
                systems. Background in machine learning and computer vision.
              </p>
            </div>
          </TerminalCard>
        </motion.div>

        {/* Roles */}
        <div className="mb-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ROLES.map((role, i) => (
            <motion.div
              key={role.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-xl border border-slate-800 bg-slate-900/50 p-6 transition-colors hover:border-emerald-500/40"
            >
              <role.icon className="mb-4 h-6 w-6 text-emerald-400" />
              <h3 className="mb-1 !text-lg font-mono text-slate-100">{role.label}</h3>
              <p className="mb-4 font-mono text-xs text-cyan-400">utsab.{role.fn}</p>
              <div className="flex flex-wrap gap-2">
                {role.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded border border-slate-700 bg-slate-800/50 px-2 py-1 font-mono text-xs text-emerald-400"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tech stack as an object literal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <TerminalCard file="techStack.ts">
            <div className="p-6 font-mono text-sm sm:p-8">
              <p className="text-slate-300">
                <span className="text-purple-400">export const</span> techStack = {"{"}
              </p>
              <div className="space-y-1 pl-4 sm:pl-6">
                {skills.map((group) => (
                  <p key={group.group}>
                    <span className="text-cyan-400">{group.group}</span>
                    <span className="text-slate-400">: [</span>
                    {group.items.map((item, i) => (
                      <span key={item}>
                        <span className="text-emerald-400">"{item}"</span>
                        {i < group.items.length - 1 && <span className="text-slate-500">, </span>}
                      </span>
                    ))}
                    <span className="text-slate-400">],</span>
                  </p>
                ))}
              </div>
              <p className="text-slate-300">{"};"}</p>
            </div>
          </TerminalCard>
        </motion.div>
      </div>
    </section>
  );
}
