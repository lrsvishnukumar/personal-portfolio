import { motion } from 'framer-motion';
import { BadgeCheck, ExternalLink, Calendar } from 'lucide-react';

export default function Certifications({ certifications = [] }) {
  return (
    <section id="certifications" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <span className="font-mono text-xs uppercase tracking-widest text-blue-400">
            04 / Credentials
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
            <span className="text-gradient">Certifications</span>
          </h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {certifications.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -3 }}
              className="glass-card flex flex-col justify-between rounded-2xl p-6 transition hover:border-cyan-400/35"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/10">
                      <BadgeCheck className="h-5 w-5 text-cyan-400" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-white">{cert.title}</h3>
                      <p className="text-sm font-medium text-blue-300">{cert.issuer}</p>
                    </div>
                  </div>

                  {cert.score && (
                    <span className="shrink-0 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-semibold text-emerald-300">
                      Score: {cert.score}
                    </span>
                  )}
                </div>

                {cert.description && (
                  <p className="mt-4 text-sm leading-relaxed text-slate-400">{cert.description}</p>
                )}
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-800/80 pt-4 text-xs text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-slate-500" />
                  {cert.issue_date || 'Verified'}
                </span>

                {cert.credential_url ? (
                  <a
                    href={cert.credential_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-cyan-300 transition hover:text-cyan-200"
                  >
                    View Certificate
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="font-mono text-[11px] text-slate-500">Credential Verified</span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
