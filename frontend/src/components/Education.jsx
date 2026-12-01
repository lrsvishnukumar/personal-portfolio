import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Calendar } from 'lucide-react';

export default function Education({ education = [] }) {
  return (
    <section id="education" className="py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <span className="font-mono text-xs uppercase tracking-widest text-blue-400">
            06 / Academic Journey
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
            <span className="text-gradient">Education</span> Timeline
          </h2>
        </motion.div>

        <div className="relative space-y-8 before:absolute before:left-5 before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-gradient-to-b before:from-blue-500/70 before:via-violet-500/50 before:to-transparent sm:before:left-6">
          {education.map((edu, idx) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="relative pl-14 sm:pl-16"
            >
              {/* Timeline Node */}
              <div className="absolute left-1.5 top-1.5 flex h-7 w-7 items-center justify-center rounded-full border border-blue-400/50 bg-[#070b14] shadow-glow sm:left-2.5">
                <GraduationCap className="h-3.5 w-3.5 text-cyan-300" />
              </div>

              <div className="glass-card rounded-2xl p-6 transition hover:border-blue-500/35">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">{edu.degree}</h3>
                    <p className="mt-0.5 text-sm font-medium text-blue-300">{edu.institution}</p>
                  </div>

                  {edu.score && (
                    <span className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 font-mono text-xs font-semibold text-cyan-300">
                      {edu.score}
                    </span>
                  )}
                </div>

                <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-slate-500" />
                    {edu.period}
                  </span>
                  {edu.location && (
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-slate-500" />
                      {edu.location}
                    </span>
                  )}
                </div>

                {edu.description && (
                  <p className="mt-4 text-sm leading-relaxed text-slate-400">{edu.description}</p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
