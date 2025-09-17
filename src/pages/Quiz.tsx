import { useParams, Link, Navigate } from 'react-router-dom'
import { getLocationBySlug } from '@/data/locations'
import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import { getLevel, setLevel, isKnowledgeRead } from '@/utils/progress'

export default function Quiz() {
  const { slug } = useParams()
  const loc = getLocationBySlug(slug)
  const [levelIndex, setLevelIndex] = useState(0)
  const [qIndex, setQIndex] = useState(0)
  const [selected, setSelected] = useState<string | null>(null)
  const [result, setResult] = useState<'correct' | 'wrong' | null>(null)

  useEffect(() => {
    if (!slug) return
    setLevelIndex(getLevel(slug))
  }, [slug])

  useEffect(() => {
    if (!slug) return
    setLevel(slug, levelIndex)
  }, [slug, levelIndex])

  if (!loc) return <div>Quiz not found.</div>
  if (slug && !isKnowledgeRead(slug)) {
    return <Navigate to={`/location/${slug}`} replace />
  }
  const level = loc.levels[levelIndex]
  const q = level?.questions[qIndex]

  function selectOption(id: string) {
    if (!q) return
    setSelected(id)
    const ok = id === q.answerId
    setResult(ok ? 'correct' : 'wrong')
    if (ok) confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } })
  }

  function next() {
    if (!q) return
    if (result === 'correct') {
      if (qIndex < level.questions.length - 1) {
        setQIndex(qIndex + 1)
        setSelected(null)
        setResult(null)
      } else {
        // completed current level
        if (loc && levelIndex < loc.levels.length - 1) {
          setLevelIndex(levelIndex + 1)
          setQIndex(0)
          setResult(null)
          setSelected(null)
        }
      }
    } else {
      // reset the question on wrong answer
      setSelected(null)
      setResult(null)
    }
  }

  return (
    <div className="space-y-6">
      <div className="glass rounded-2xl p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">{loc.name} — Level {level?.id}: {level?.title}</h2>
          <Link to={`/location/${loc.slug}`} className="btn">Read Info</Link>
        </div>
        {q ? (
          <div className="mt-5">
            <motion.p className="text-lg" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
              {q.prompt}
            </motion.p>
            <div className="mt-4 grid gap-3">
              {q.options.map((o, i) => (
                <motion.button
                  key={o.id}
                  onClick={() => selectOption(o.id)}
                  className={`glass text-left rounded-xl px-4 py-3 ${selected === o.id ? (result === 'correct' ? 'border-green-400/60 bg-green-400/10' : 'border-red-400/60 bg-red-400/10') : ''}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <span className="font-medium">{o.text}</span>
                </motion.button>
              ))}
            </div>
            <div className="mt-5 flex items-center justify-between">
              <div>
                {result === 'correct' && <span className="text-green-400">Correct! 🎉</span>}
                {result === 'wrong' && <span className="text-red-400">Try again!</span>}
                {selected && q.explain && (
                  <p className="text-white/70 mt-2 text-sm">{q.explain}</p>
                )}
              </div>
              <button onClick={next} className="btn-accent">{result === 'correct' ? 'Next' : 'Retry'}</button>
            </div>
          </div>
        ) : (
          <div className="mt-6 text-center">
            <p className="text-white/80">You have completed all levels for this location! 🎖️</p>
            <div className="mt-4 flex justify-center gap-2">
              <Link to="/" className="btn">Back Home</Link>
              <Link to={`/location/${loc.slug}`} className="btn-accent">Read More</Link>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
