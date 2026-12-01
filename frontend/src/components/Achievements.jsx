import { motion } from 'framer-motion';
import { Trophy, Award, Sparkles } from 'lucide-react';

export default function Achievements({ achievements = [] }) {
  return (
    <section id="achievements" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <span className="font-mono text-xs uppercase tracking-widest text-blue-400">
            05 / Recognition
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
            Honors & <span className="text-gradient">Achievements</span>
          </h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {achievements.map((item, idx) => {
            const isFirst = item.position?.toLowerCase().includes('1st') || item.title?.toLowerCase().includes('first');
            const Icon = isFirst ? Trophy : Award;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -3 }}
                className="glass-card relative overflow-hidden rounded-2xl p-6 transition hover:border-violet-500/40"
              >
                <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-violet-500/10 blur-2xl" />

                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${
                        isFirst
                          ? 'border-amber-400/35 bg-amber-400/10 text-amber-300'
                          : 'border-violet-400/35 bg-violet-400/10 text-violet-300'
                      }`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-white">{item.title}</h3>
                      <p className="text-sm font-medium text-violet-300">
                        {item.event_name} • {item.organizer}
                      </p>
                    </div>
                  </div>

                  {item.position && (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 font-mono text-xs font-semibold text-blue-300">
                      <Sparkles className="h-3 w-3" />
                      {item.position}
                    </span>
                  )}
                </div>

                {item.description && (
                  <p className="mt-4 text-sm leading-relaxed text-slate-400">{item.description}</p>
                )}

                {item.year && (
                  <div className="mt-5 border-t border-slate-800/80 pt-3 font-mono text-xs text-slate-500">
                    Year: {item.year}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
