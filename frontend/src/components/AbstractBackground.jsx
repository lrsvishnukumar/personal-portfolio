import { motion } from 'framer-motion';

export default function AbstractBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#05070e]">
      {/* Subtle architectural grid */}
      <div
        className="absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #94a3b8 1px, transparent 1px), linear-gradient(to bottom, #94a3b8 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Electric blue ambient orb */}
      <motion.div
        animate={{ x: [0, 30, -20, 0], y: [0, -25, 20, 0], scale: [1, 1.06, 0.96, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -left-32 -top-32 h-[460px] w-[460px] rounded-full bg-blue-600/20 blur-[130px]"
      />

      {/* Violet ambient orb */}
      <motion.div
        animate={{ x: [0, -35, 20, 0], y: [0, 30, -15, 0], scale: [1, 0.94, 1.05, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -right-28 top-1/4 h-[420px] w-[420px] rounded-full bg-violet-600/18 blur-[130px]"
      />

      {/* Subtle cyan lower glow */}
      <motion.div
        animate={{ x: [0, 25, -25, 0], y: [0, -20, 15, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-0 left-1/3 h-[340px] w-[340px] rounded-full bg-cyan-500/10 blur-[120px]"
      />

      {/* Radial vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#05070e_85%)]" />
    </div>
  );
}
