import { useCallback, useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

const EASE = [0.16, 1, 0.3, 1]

/* Scroll-triggered reveal ------------------------------------------------- */
export function Reveal({ children, delay = 0, y = 26, className = '', as = 'div' }) {
  const MotionTag = motion[as] || motion.div
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.75, delay, ease: EASE }}
    >
      {children}
    </MotionTag>
  )
}

/* Word-by-word headline animation ---------------------------------------- */
export function RevealWords({ text, className = '', delay = 0, stagger = 0.05 }) {
  const words = text.split(' ')
  return (
    <span className={className}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="inline-block overflow-hidden align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: '110%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{ duration: 0.9, delay: delay + i * stagger, ease: EASE }}
          >
            {word}
            {i < words.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

/* Section shell with eyebrow + title ------------------------------------- */
export function SectionHeading({ index, eyebrow, title, blurb, align = 'left' }) {
  const centered = align === 'center'
  return (
    <div className={`mb-12 sm:mb-16 ${centered ? 'text-center' : ''}`}>
      <Reveal>
        <div
          className={`flex items-center gap-3 ${centered ? 'justify-center' : ''}`}
        >
          {index && <span className="label text-cyanx/80">{index}</span>}
          <span className="label">{eyebrow}</span>
          <span className="hairline hidden w-16 sm:block" />
        </div>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.1] tracking-tight text-white sm:text-4xl md:text-5xl">
          {title}
        </h2>
      </Reveal>
      {blurb && (
        <Reveal delay={0.16}>
          <p
            className={`mt-5 max-w-2xl text-[15px] leading-relaxed text-neutral-400 sm:text-base ${
              centered ? 'mx-auto' : ''
            }`}
          >
            {blurb}
          </p>
        </Reveal>
      )}
    </div>
  )
}

/* Card that tilts slightly and tracks the cursor for a spotlight ---------- */
export function TiltCard({ children, className = '', tilt = 5 }) {
  const ref = useRef(null)
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)

  const rotateX = useSpring(useTransform(my, [0, 1], [tilt, -tilt]), {
    stiffness: 180,
    damping: 20,
  })
  const rotateY = useSpring(useTransform(mx, [0, 1], [-tilt, tilt]), {
    stiffness: 180,
    damping: 20,
  })

  const handleMove = useCallback(
    (e) => {
      const el = ref.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const px = (e.clientX - rect.left) / rect.width
      const py = (e.clientY - rect.top) / rect.height
      mx.set(px)
      my.set(py)
      el.style.setProperty('--mx', `${px * 100}%`)
      el.style.setProperty('--my', `${py * 100}%`)
    },
    [mx, my]
  )

  const handleLeave = useCallback(() => {
    mx.set(0.5)
    my.set(0.5)
  }, [mx, my])

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ rotateX, rotateY, transformPerspective: 1200 }}
      className={`spotlight relative ${className}`}
    >
      {children}
    </motion.div>
  )
}

/* Button that leans toward the cursor ------------------------------------ */
export function Magnetic({ children, strength = 0.28, className = '' }) {
  const ref = useRef(null)
  const x = useSpring(useMotionValue(0), { stiffness: 240, damping: 18 })
  const y = useSpring(useMotionValue(0), { stiffness: 240, damping: 18 })

  const onMove = (e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength)
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength)
  }

  const onLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ x, y }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  )
}

/* Ambient blurred colour blobs behind a section -------------------------- */
export function Aura({ className = '' }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div className="absolute -left-24 top-0 h-[420px] w-[420px] rounded-full bg-cyanx/[0.10] blur-[130px]" />
      <div className="absolute -right-20 bottom-0 h-[380px] w-[380px] rounded-full bg-violetx/[0.12] blur-[130px]" />
    </div>
  )
}
