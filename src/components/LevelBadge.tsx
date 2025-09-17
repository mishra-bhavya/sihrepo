import { motion } from 'framer-motion'

export default function LevelBadge({ level }: { level: number }) {
  const colors = ['from-slate-500', 'from-primary', 'from-accent']
  const from = colors[Math.min(level, colors.length - 1)]
  return (
    <motion.span
      className={`inline-flex items-center gap-1 rounded-full bg-gradient-to-br ${from} to-transparent px-3 py-1 text-sm font-medium text-white/90`}
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
    >
      ⭐ Level {level}
    </motion.span>
  )
}
