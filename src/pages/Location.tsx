import { useParams, Link } from 'react-router-dom'
import { getLocationBySlug } from '@/data/locations'
import { motion } from 'framer-motion'
import LevelBadge from '@/components/LevelBadge'
import { markKnowledgeRead, getLevel } from '@/utils/progress'

export default function Location() {
  const { slug } = useParams()
  const loc = getLocationBySlug(slug)
  if (!loc) return <div>Location not found.</div>

  return (
    <div className="space-y-6">
      <div className="glass rounded-2xl p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold">{loc.name}</h2>
            <p className="text-white/70 mt-1">{loc.summary}</p>
          </div>
          <LevelBadge level={getLevel(loc.slug) + 1} />
        </div>
        <div className="mt-4 grid gap-3">
          {loc.details.map((d, i) => (
            <motion.p key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i }} className="text-white/80">
              {d}
            </motion.p>
          ))}
        </div>
        <div className="mt-5 flex gap-2">
          <Link
            to={`/quiz/${loc.slug}`}
            className="btn-accent"
            onClick={() => markKnowledgeRead(loc.slug)}
          >
            I read it — Start Quiz
          </Link>
          <Link to="/" className="btn">Back</Link>
        </div>
      </div>
    </div>
  )
}
