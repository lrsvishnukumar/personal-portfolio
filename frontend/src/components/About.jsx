import { motion } from 'framer-motion';
import { GraduationCap, Building2, Award, MapPin, UserCheck } from 'lucide-react';

export default function About({ about }) {
  if (!about) return null;

  const details = [
    { icon: GraduationCap, label: 'Education', value: about.education_degree, color: 'text-blue-400' },
    { icon: Building2, label: 'College', value: about.college, color: 'text-violet-400' },
    { icon: Award, label: 'CGPA', value: about.cgpa, color: 'text-cyan-400' },
    { icon: MapPin, label: 'Location', value: about.location, color: 'text-emerald-400' },
    { icon: UserCheck, label: 'Current Status', value: about.current_status, color: 'text-amber-400' },
  ];

  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <span className="font-mono text-xs uppercase tracking-widest text-blue-400">
            01 / Introduction
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
            About <span className="text-gradient">Me</span>
          </h2>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-card rounded-2xl p-7 sm:p-9 lg:col-span-7"
          >
            <p className="text-base leading-relaxed text-slate-300 sm:text-lg">{about.bio}</p>

            {about.interests?.length > 0 && (
              <div className="mt-7 border-t border-slate-800/80 pt-6">
                <h3 className="font-mono text-xs uppercase tracking-wider text-slate-500">
                  Core Interests
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {about.interests.map((interest) => (
                    <span
                      key={interest}
                      className="rounded-lg border border-slate-700/70 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-300"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="grid gap-3.5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1"
          >
            {details.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="glass-card flex items-center gap-4 rounded-xl px-5 py-4 transition hover:border-blue-500/30"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/90">
                    <Icon className={`h-5 w-5 ${item.color}`} />
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-slate-100">{item.value}</p>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
