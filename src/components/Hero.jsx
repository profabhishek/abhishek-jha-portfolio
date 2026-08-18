import { Suspense, lazy } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react'
import { profile, socials, stats } from '../data/content'
import { Magnetic, RevealWords } from './ui'
import { useDeviceTier } from '../hooks/useDeviceTier'

const ParticleField = lazy(() => import('./ParticleField'))

const EASE = [0.16, 1, 0.3, 1]

export default function Hero() {
  const tier = useDeviceTier()

  const scrollTo = (id) => (e) => {
    e.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-20 sm:pt-32"
    >
      {/* ── Backdrop layers ────────────────────────────────────────────── */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {/* blueprint grid, faded out toward the edges */}
        <div
          className="grid-bg absolute inset-0 opacity-[0.55]"
          style={{
            maskImage: 'radial-gradient(ellipse 75% 60% at 50% 40%, black 20%, transparent 78%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 75% 60% at 50% 40%, black 20%, transparent 78%)',
          }}
        />
        {/* colour wash */}
        <div className="absolute -top-40 left-1/2 h-[560px] w-[880px] -translate-x-1/2 rounded-full bg-violetx/[0.13] blur-[150px]" />
        <div className="absolute bottom-0 left-0 h-[420px] w-[520px] rounded-full bg-cyanx/[0.09] blur-[140px]" />
        {/* fade into the next section */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink-950" />
      </div>

      {/* ── 3D particle cloud ──────────────────────────────────────────── */}
      <div
        aria-hidden
        className="hero-canvas-mask pointer-events-none absolute inset-0 md:left-auto md:right-0 md:w-[58%]"
      >
        {tier === 'off' ? (
          <div className="absolute inset-0 grid place-items-center">
            <div className="h-[300px] w-[300px] animate-float rounded-full bg-[radial-gradient(circle_at_35%_30%,rgba(34,211,238,0.35),rgba(139,92,246,0.22)_45%,transparent_70%)] blur-xl sm:h-[420px] sm:w-[420px]" />
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.6, ease: EASE, delay: 0.15 }}
            className="absolute inset-0 opacity-[0.45] md:opacity-100"
          >
            <Suspense fallback={null}>
              <ParticleField tier={tier} />
            </Suspense>
          </motion.div>
        )}
      </div>

      {/* On phones the cloud sits directly behind the copy, so lift contrast
          back with a scrim that fades in toward the bottom of the section. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/75 to-transparent md:hidden"
      />

      {/* ── Content ────────────────────────────────────────────────────── */}
      <div className="container-x relative z-10">
        <div className="max-w-2xl">
          {/* availability pill */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] py-1.5 pl-2 pr-4 backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-400">
              Open to AI Engineering roles
            </span>
          </motion.div>

          {/* name */}
          <h1 className="font-display text-[clamp(2.85rem,10vw,6.25rem)] font-bold leading-[0.92] tracking-[-0.035em] text-white">
            <RevealWords text={profile.first} delay={0.15} />
            {/* w-fit so the gradient stops land across the word itself
                rather than across the full width of the line box. */}
            <span className="block w-fit gradient-text">
              <RevealWords text={profile.last} delay={0.28} />
            </span>
          </h1>

          {/* role line */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.55 }}
            className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2"
          >
            <span className="hairline w-10" />
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-neutral-300 sm:text-xs">
              AI Engineer
            </span>
            <span className="h-1 w-1 rounded-full bg-neutral-600" />
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-neutral-300 sm:text-xs">
              Software Developer
            </span>
          </motion.div>

          {/* tagline */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.65, ease: EASE }}
            className="mt-7 max-w-xl text-[15px] leading-relaxed text-neutral-400 sm:text-lg sm:leading-relaxed"
          >
            {profile.tagline}
          </motion.p>

          {/* location */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.78 }}
            className="mt-5 flex items-center gap-2 text-sm text-neutral-500"
          >
            <MapPin size={14} className="text-cyanx/70" />
            {profile.location}
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.85, ease: EASE }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Magnetic>
              <a href="#work" onClick={scrollTo('work')} className="btn-primary">
                View selected work
                <ArrowUpRight size={16} />
              </a>
            </Magnetic>
            <Magnetic strength={0.2}>
              <a href="#contact" onClick={scrollTo('contact')} className="btn-ghost">
                Get in touch
              </a>
            </Magnetic>
          </motion.div>

          {/* socials */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="mt-8 flex items-center gap-5"
          >
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer noopener"
                className="group flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-500 transition-colors hover:text-white"
              >
                {s.label}
                <ArrowUpRight
                  size={12}
                  className="translate-y-px opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100"
                />
              </a>
            ))}
          </motion.div>
        </div>

        {/* stats strip */}
        <motion.dl
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.1, ease: EASE }}
          className="mt-16 grid max-w-3xl grid-cols-2 gap-x-6 gap-y-7 border-t border-white/[0.07] pt-8 sm:grid-cols-4"
        >
          {stats.map((s) => (
            <div key={s.label}>
              {/* Word-length values ("Gov. of India") step down a size so they
                  still sit on one line beside the numeric tiles. */}
              <dt
                className={`font-display font-semibold leading-tight text-white ${
                  s.value.length > 3 ? 'text-lg sm:text-xl' : 'text-2xl sm:text-3xl'
                }`}
              >
                {s.value}
                {s.unit && <span className="ml-1 text-sm font-normal accent-text">{s.unit}</span>}
              </dt>
              <dd className="mt-1.5 text-[11px] leading-snug text-neutral-500 sm:text-xs">
                {s.label}
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>

      {/* scroll cue */}
      <motion.a
        href="#about"
        onClick={scrollTo('about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        aria-label="Scroll to about"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-neutral-600 transition-colors hover:text-neutral-300 lg:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={14} />
        </motion.span>
      </motion.a>
    </section>
  )
}
