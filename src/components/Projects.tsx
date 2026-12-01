import { motion } from "motion/react";
import { Calendar, Github } from "lucide-react";
import { projects } from "../data/profile";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { SectionHeader } from "./SectionHeader";

export function Projects() {
  return (
    <section id="projects" className="relative overflow-hidden py-28">
      <div className="absolute inset-0 bg-slate-950" />
      <div className="absolute top-40 right-0 h-96 w-96 rounded-full bg-purple-500/5 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader command="ls ~/projects" title="Projects[]" note="Personal & academic work, 2022 – 2025" />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
              className="group"
            >
              <div className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-800 bg-slate-900/50 transition-colors duration-300 hover:border-emerald-500/50">
                <div className="relative aspect-video overflow-hidden bg-slate-800">
                  <ImageWithFallback
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/30 to-transparent" />
                </div>

                <div className="flex flex-grow flex-col p-6">
                  <span className="mb-3 flex items-center gap-2 font-mono text-sm text-cyan-400">
                    <Calendar className="h-3 w-3" />
                    {project.year}
                  </span>
                  <h3 className="mb-3 !text-xl font-mono text-slate-100">{project.title}</h3>
                  <p className="mb-4 flex-grow text-sm leading-relaxed text-slate-400">{project.description}</p>

                  <div className="mb-4 flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-slate-700 bg-slate-800/50 px-2 py-1 font-mono text-xs text-emerald-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link flex items-center justify-center gap-2 rounded-lg border border-slate-700 bg-slate-800/50 px-4 py-2 transition-colors hover:border-emerald-500 hover:bg-emerald-500/10"
                  >
                    <Github className="h-4 w-4 text-slate-400 group-hover/link:text-emerald-400" />
                    <span className="font-mono text-sm text-slate-400 group-hover/link:text-emerald-400">
                      View code
                    </span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
