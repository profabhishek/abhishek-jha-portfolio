import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { navLinks, profile } from '../data/content'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* Highlight whichever section owns the middle of the viewport. */
  useEffect(() => {
    const sections = navLinks
      .map((l) => document.getElementById(l.id))
      .filter(Boolean)
    if (!sections.length) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  /* Lock body scroll while the mobile sheet is open. */
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const go = (id) => (e) => {
    e.preventDefault()
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          scrolled
            ? 'border-b border-white/[0.07] bg-ink-950/70 backdrop-blur-xl'
            : 'border-b border-transparent'
        }`}
      >
        <nav className="container-x flex h-16 items-center justify-between sm:h-20">
          {/* Monogram */}
          <a
            href="#top"
            onClick={go('top')}
            className="group flex items-center gap-3"
            aria-label="Back to top"
          >
            <span className="relative grid h-9 w-9 place-items-center rounded-xl border border-white/[0.12] bg-white/[0.04] font-display text-sm font-bold text-white transition-colors duration-300 group-hover:border-white/30">
              AJ
              <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-gradient-to-br from-cyanx to-violetx" />
            </span>
            <span className="hidden text-sm font-medium text-neutral-300 transition-colors group-hover:text-white sm:block">
              {profile.name}
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={go(link.id)}
                className={`relative rounded-full px-4 py-2 text-sm transition-colors duration-300 ${
                  active === link.id ? 'text-white' : 'text-neutral-400 hover:text-white'
                }`}
              >
                {active === link.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full border border-white/10 bg-white/[0.06]"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative">{link.label}</span>
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <a
              href={profile.resume}
              download
              className="hidden items-center gap-1.5 rounded-full border border-white/[0.12] bg-white/[0.04] px-4 py-2 text-sm text-neutral-200 transition-all duration-300 hover:border-white/30 hover:text-white sm:inline-flex"
            >
              Résumé
              <ArrowUpRight size={14} />
            </a>

            <button
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              className="grid h-10 w-10 place-items-center rounded-xl border border-white/[0.12] bg-white/[0.04] text-neutral-200 transition-colors hover:border-white/30 hover:text-white md:hidden"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>

        {/* Reading progress */}
        <motion.div
          style={{ scaleX: progress }}
          className="h-px origin-left bg-gradient-to-r from-cyanx to-violetx"
        />
      </motion.header>

      {/* Mobile sheet.
          Not wrapped in AnimatePresence — its exit animation does not reliably
          finish, which stranded a full-screen overlay at opacity 0 that
          swallowed every tap after the menu "closed". */}
      {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-ink-950/95 backdrop-blur-2xl md:hidden"
          >
            <div className="container-x flex h-full flex-col justify-center gap-2 pb-20">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={go(link.id)}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * i + 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="group flex items-baseline gap-4 border-b border-white/[0.06] py-5"
                >
                  <span className="label text-cyanx/70">0{i + 1}</span>
                  <span className="font-display text-3xl font-semibold text-neutral-300 transition-colors group-hover:text-white">
                    {link.label}
                  </span>
                </motion.a>
              ))}
              <motion.a
                href={profile.resume}
                download
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.5 }}
                className="btn-primary mt-8 self-start"
              >
                Download Résumé
                <ArrowUpRight size={16} />
              </motion.a>
            </div>
          </motion.div>
      )}
    </>
  )
}
