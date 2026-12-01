import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Code2, Globe, Server, Database, Wrench, Sparkles } from 'lucide-react';

const CATEGORY_META = {
  Programming: { icon: Code2, accent: 'from-blue-500 to-cyan-400', badge: 'text-blue-400' },
  Frontend: { icon: Globe, accent: 'from-cyan-400 to-blue-500', badge: 'text-cyan-400' },
  Backend: { icon: Server, accent: 'from-violet-500 to-blue-500', badge: 'text-violet-400' },
  Database: { icon: Database, accent: 'from-emerald-400 to-cyan-400', badge: 'text-emerald-400' },
  Tools: { icon: Wrench, accent: 'from-amber-400 to-violet-500', badge: 'text-amber-400' },
};

export default function Skills({ skills = [] }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(skills.map((s) => s.category)));
    return ['All', ...unique];
  }, [skills]);

  const filteredSkills = useMemo(() => {
    if (selectedCategory === 'All') return skills;
    return skills.filter((s) => s.category === selectedCategory);
  }, [skills, selectedCategory]);

  return (
    <section id="skills" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end"
        >
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-blue-400">
              02 / Technical Arsenal
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              Technical <span className="text-gradient">Skills</span>
            </h2>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition ${
                  selectedCategory === cat
                    ? 'border border-blue-500/40 bg-blue-500/15 text-blue-300'
                    : 'border border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredSkills.map((skill, idx) => {
            const meta = CATEGORY_META[skill.category] || {
              icon: Sparkles,
              accent: 'from-blue-500 to-violet-500',
              badge: 'text-blue-400',
            };
            const Icon = meta.icon;

            return (
              <motion.div
                key={skill.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.3) }}
                whileHover={{ y: -3 }}
                className="glass-card group rounded-xl p-5 transition hover:border-blue-500/35"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/90">
                      <Icon className={`h-4 w-4 ${meta.badge}`} />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-white">{skill.name}</h3>
                      <p className="text-[11px] text-slate-500">{skill.category}</p>
                    </div>
                  </div>
                  <span className="font-mono text-xs font-medium text-slate-400">
                    {skill.proficiency}%
                  </span>
                </div>

                {/* Animated Progress Bar */}
                <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-800/90">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.proficiency}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, ease: 'easeOut', delay: 0.1 }}
                    className={`h-full rounded-full bg-gradient-to-r ${meta.accent}`}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
