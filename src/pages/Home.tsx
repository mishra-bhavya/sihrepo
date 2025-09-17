import { Link } from 'react-router-dom'
import { locations } from '@/data/locations'
import { motion } from 'framer-motion'
import { getLevel, isKnowledgeRead } from '@/utils/progress'

export default function Home() {
  return (
    <div className="space-y-8">
      <section className="text-center">
        <motion.h1
          className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Explore Sikkim. Learn. Conquer the Quiz.
        </motion.h1>
        <motion.p
          className="mt-3 text-white/70 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          Visit each location to read a short knowledge card. Then attempt the quiz to unlock higher levels and collect badges.
        </motion.p>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {locations.map((loc, idx) => (
          <motion.div
            key={loc.slug}
            className="glass rounded-2xl p-5 card-hover"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.05 * idx }}
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-xl font-semibold">{loc.name}</h3>
                <p className="text-white/60 mt-1">{loc.summary}</p>
              </div>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-wide">
                {loc.category}
              </span>
            </div>
            <div className="mt-4 flex gap-2">
              <Link to={`/location/${loc.slug}`} className="btn">
                Learn
              </Link>
              {isKnowledgeRead(loc.slug) ? (
                <Link to={`/quiz/${loc.slug}`} className="btn-accent">
                  Quiz (Lvl {getLevel(loc.slug) + 1})
                </Link>
              ) : (
                <span className="btn-accent opacity-60 cursor-not-allowed">Read first</span>
              )}
            </div>
          </motion.div>
        ))}
      </section>
    </div>
  )
}
