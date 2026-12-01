import { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, Eye, Shield, Landmark, Zap, Code2 } from 'lucide-react';
import ProjectModal from './ProjectModal.jsx';

const ACCENT_STYLES = {
  blue: {
    gradient: 'from-blue-600/25 via-blue-500/10 to-transparent',
    border: 'hover:border-blue-500/45',
    iconColor: 'text-blue-400',
    icon: Landmark,
  },
  violet: {
    gradient: 'from-violet-600/25 via-purple-500/10 to-transparent',
    border: 'hover:border-violet-500/45',
    iconColor: 'text-violet-400',
    icon: Zap,
  },
  cyan: {
    gradient: 'from-cyan-500/25 via-blue-500/10 to-transparent',
    border: 'hover:border-cyan-400/45',
    iconColor: 'text-cyan-400',
    icon: Shield,
  },
};

export default function Projects({ projects = [] }) {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <section id="projects" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <span className="font-mono text-xs uppercase tracking-widest text-blue-400">
            03 / Selected Work
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
            Featured <span className="text-gradient">Projects</span>
          </h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, idx) => {
            const style = ACCENT_STYLES[project.accent_color] || ACCENT_STYLES.blue;
            const Icon = style.icon || Code2;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -5 }}
                className={`glass-card group flex flex-col overflow-hidden rounded-2xl transition ${style.border}`}
              >
                {/* Abstract Illustration Header */}
                <div
                  className={`relative flex h-36 items-center justify-between overflow-hidden border-b border-slate-800/80 bg-gradient-to-br ${style.gradient} p-6`}
                >
                  <div
                    className="absolute inset-0 opacity-20"
                    style={{
                      backgroundImage:
                        'radial-gradient(circle at 2px 2px, rgba(148,163,184,0.35) 1px, transparent 0)',
                      backgroundSize: '18px 18px',
                    }}
                  />
                  <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-xl border border-slate-700/60 bg-slate-950/70 backdrop-blur-md">
                    <Icon className={`h-6 w-6 ${style.iconColor}`} />
                  </div>
                  <span className="relative z-10 rounded-full border border-slate-700/70 bg-slate-950/60 px-2.5 py-1 font-mono text-[11px] text-slate-400">
                    0{idx + 1}
                  </span>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-lg font-bold text-white transition group-hover:text-blue-300">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-400">
                    {project.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {(project.tech_stack || []).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-800 bg-slate-900/80 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="mt-6 flex items-center justify-between border-t border-slate-800/80 pt-4">
                    <div className="flex items-center gap-3">
                      {project.github_url && (
                        <a
                          href={project.github_url}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} GitHub`}
                          className="text-slate-400 transition hover:text-white"
                        >
                          <Github className="h-4 w-4" />
                        </a>
                      )}
                      {project.live_url && (
                        <a
                          href={project.live_url}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} Live Demo`}
                          className="text-slate-400 transition hover:text-cyan-300"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-blue-500/30 bg-blue-500/10 px-3 py-1.5 text-xs font-medium text-blue-300 transition hover:bg-blue-500/20 hover:text-white"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      View Details
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
}
