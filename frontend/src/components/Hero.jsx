import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Mail, Sparkles, Code2, Cpu, Layers } from 'lucide-react';

export default function Hero({ about }) {
  const interests =
    about?.interests?.length > 0
      ? about.interests
      : ['Full-Stack Web Development', 'Software Architecture', 'Problem Solving'];

  const [interestIndex, setInterestIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setInterestIndex((prev) => (prev + 1) % interests.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [interests.length]);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center pt-24 pb-16 sm:pt-28 sm:pb-24"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Column: Typography & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="lg:col-span-7"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-500/25 bg-blue-500/10 px-3.5 py-1.5 text-xs font-medium text-blue-300">
            <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
            <span>{about?.full_name || 'Vishnu Kumar L S'}</span>
          </div>

          <h1 className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {about?.hero_heading || 'Building Digital Experiences Through Code.'}
          </h1>

          <p className="mt-5 text-base font-medium text-cyan-300/90 sm:text-lg">
            {about?.hero_subtitle ||
              'Third-Year Information Technology Student | Full Stack Developer | Tech Enthusiast'}
          </p>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
            {about?.hero_intro}
          </p>

          {/* Animated Interest Ticker */}
          <div className="mt-6 flex flex-wrap items-center gap-2.5 text-sm">
            <span className="font-mono text-xs uppercase tracking-wider text-slate-500">
              Focused on:
            </span>
            <div className="relative h-7 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={interests[interestIndex]}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35 }}
                  className="inline-flex items-center rounded-md border border-violet-500/30 bg-violet-500/10 px-2.5 py-0.5 font-mono text-xs font-medium text-violet-300"
                >
                  {interests[interestIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-glow transition hover:from-blue-500 hover:to-violet-500"
            >
              Explore My Work
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/70 px-6 py-3.5 text-sm font-semibold text-slate-200 backdrop-blur-md transition hover:border-cyan-400/50 hover:text-white"
            >
              <Mail className="h-4 w-4 text-cyan-400" />
              Contact Me
            </motion.a>
          </div>
        </motion.div>

        {/* Right Column: Abstract Developer Card (No Personal Photo) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative hidden lg:col-span-5 lg:block"
        >
          <div className="glass-card relative overflow-hidden rounded-2xl p-6 shadow-2xl">
            <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-blue-500/20 blur-2xl" />
            <div className="absolute -bottom-12 -left-12 h-40 w-40 rounded-full bg-violet-500/20 blur-2xl" />

            {/* Window Controls */}
            <div className="mb-5 flex items-center justify-between border-b border-slate-800/80 pb-4">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-rose-500/70" />
                <span className="h-3 w-3 rounded-full bg-amber-500/70" />
                <span className="h-3 w-3 rounded-full bg-emerald-500/70" />
              </div>
              <span className="font-mono text-xs text-slate-500">developer.profile.json</span>
            </div>

            {/* Abstract Code & Architecture Representation */}
            <div className="space-y-2.5 font-mono text-xs leading-relaxed">
              <div className="text-slate-500">
                <span className="text-violet-400">const</span>{' '}
                <span className="text-cyan-300">engineer</span> = {'{'}
              </div>
              <div className="pl-4">
                <span className="text-slate-400">name:</span>{' '}
                <span className="text-emerald-300">"{about?.full_name || 'Vishnu Kumar L S'}"</span>,
              </div>
              <div className="pl-4">
                <span className="text-slate-400">degree:</span>{' '}
                <span className="text-emerald-300">
                  "{about?.education_degree || 'B.Tech Information Technology'}"
                </span>
                ,
              </div>
              <div className="pl-4">
                <span className="text-slate-400">cgpa:</span>{' '}
                <span className="text-blue-300">"{about?.cgpa || '8.56/10'}"</span>,
              </div>
              <div className="pl-4">
                <span className="text-slate-400">location:</span>{' '}
                <span className="text-emerald-300">"{about?.location || 'Chennai, India'}"</span>,
              </div>
              <div className="pl-4">
                <span className="text-slate-400">focus:</span>{' '}
                <span className="text-amber-300">"{interests[interestIndex]}"</span>
              </div>
              <div className="text-slate-500">{'}'};</div>
            </div>

            {/* Abstract Pillar Icons */}
            <div className="mt-6 grid grid-cols-3 gap-3 border-t border-slate-800/80 pt-5">
              <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3 text-center">
                <Code2 className="mx-auto h-5 w-5 text-blue-400" />
                <p className="mt-1.5 text-[11px] font-medium text-slate-300">Clean Code</p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3 text-center">
                <Layers className="mx-auto h-5 w-5 text-violet-400" />
                <p className="mt-1.5 text-[11px] font-medium text-slate-300">Full-Stack</p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3 text-center">
                <Cpu className="mx-auto h-5 w-5 text-cyan-400" />
                <p className="mt-1.5 text-[11px] font-medium text-slate-300">Systems</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
