import { Outlet, Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

export default function App() {
  const location = useLocation()
  return (
    <div className="min-h-full">
      <GradientBg />
      <header className="sticky top-0 z-40">
        <nav className="glass mx-auto mt-6 w-[94%] max-w-6xl rounded-2xl px-4 py-3">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <motion.div
                initial={{ rotate: -10, scale: 0.9 }}
                animate={{ rotate: 0, scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                className="h-9 w-9 rounded-xl bg-gradient-to-br from-primary to-accent shadow-glow"
              />
              <span className="font-display text-xl font-semibold tracking-wide">
                Sikkim Quest
              </span>
            </Link>
            <div className="flex items-center gap-2">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `btn ${isActive ? 'bg-primary/40' : ''}`
                }
              >
                Home
              </NavLink>
            </div>
          </div>
        </nav>
      </header>
      <main className="mx-auto my-8 w-[94%] max-w-6xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  )
}

function GradientBg() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(600px_300px_at_10%_10%,rgba(14,165,233,0.15),transparent),radial-gradient(400px_200px_at_90%_20%,rgba(245,158,11,0.15),transparent)]" />
    </div>
  )
}
