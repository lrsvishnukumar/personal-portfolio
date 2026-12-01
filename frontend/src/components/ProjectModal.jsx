import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Github, ExternalLink, Layers } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      window.addEventListener('keydown', onKeyDown);
    }
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-700/70 p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute right-5 top-5 rounded-lg border border-slate-800 bg-slate-900/80 p-2 text-slate-400 transition hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-300">
              <Layers className="h-3.5 w-3.5" />
              Project Architecture
            </div>

            <h3 className="pr-8 font-display text-2xl font-bold text-white">{project.title}</h3>
            <p className="mt-2 text-sm text-cyan-300/90">{project.summary}</p>

            <div className="mt-6 space-y-4 border-t border-slate-800/80 pt-5">
              <h4 className="font-mono text-xs uppercase tracking-wider text-slate-500">
                Overview & Implementation
              </h4>
              <p className="whitespace-pre-line text-sm leading-relaxed text-slate-300 sm:text-base">
                {project.description}
              </p>
            </div>

            <div className="mt-6">
              <h4 className="font-mono text-xs uppercase tracking-wider text-slate-500">
                Technology Stack
              </h4>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {(project.tech_stack || []).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-slate-700/80 bg-slate-900/90 px-2.5 py-1 font-mono text-xs text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-slate-800/80 pt-5">
              {project.github_url && (
                <a
                  href={project.github_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-blue-500/50 hover:text-white"
                >
                  <Github className="h-4 w-4" />
                  GitHub Repository
                </a>
              )}
              {project.live_url && (
                <a
                  href={project.live_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2.5 text-sm font-medium text-white transition hover:from-blue-500 hover:to-violet-500"
                >
                  <ExternalLink className="h-4 w-4" />
                  Live Demo
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
