import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Award, Expand, X } from 'lucide-react'
import { credential } from '../data/content'
import { Reveal } from './ui'

const EASE = [0.16, 1, 0.3, 1]

export default function Certificate() {
  const [open, setOpen] = useState(false)

  /* Close on Escape, and hold the page still while the overlay is up. */
  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <Reveal>
        <div className="glass glass-hover relative mt-6 overflow-hidden rounded-3xl p-5 sm:mt-8 sm:p-7">
          {/* warm magenta wash, nodding to the Telekom brand on the certificate */}
          <div
            aria-hidden
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#E20074]/[0.13] blur-[90px]"
          />

          <div className="relative grid items-center gap-6 sm:grid-cols-[minmax(0,320px)_minmax(0,1fr)] sm:gap-8">
            {/* thumbnail */}
            <button
              onClick={() => setOpen(true)}
              className="group relative block overflow-hidden rounded-xl border border-white/10 bg-white"
              aria-label="View the Talent Hack certificate full size"
            >
              <img
                src={credential.image}
                alt={`${credential.kind} awarded to Abhishek Jha for ${credential.event}, ${credential.issuer}`}
                width="1600"
                height="1066"
                loading="lazy"
                decoding="async"
                className="block w-full transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-ink-950/55 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-ink-950/70 px-3.5 py-1.5 text-xs text-white">
                  <Expand size={13} />
                  View certificate
                </span>
              </span>
            </button>

            {/* details */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E20074]/30 bg-[#E20074]/10 px-3 py-1">
                <Award size={13} className="text-[#FF5FA8]" />
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF8FC3]">
                  Hackathon
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {credential.event}
              </h3>
              <p className="mt-2 text-[15px] text-neutral-300">{credential.issuer}</p>

              <dl className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {[
                  ['Recognition', credential.kind],
                  ['Built there', credential.project],
                  ['Venue', credential.place],
                  ['Date', credential.date],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="label">{k}</dt>
                    <dd className="mt-1 text-[13.5px] text-neutral-300">{v}</dd>
                  </div>
                ))}
              </dl>

              <p className="mt-5 border-l border-white/10 pl-4 text-[13.5px] leading-relaxed text-neutral-400">
                {credential.note}
              </p>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Full-size viewer.
          Deliberately NOT wrapped in AnimatePresence: its exit animation does
          not reliably complete here, which left a click-swallowing overlay at
          opacity 0 covering the page. Enter animates, close unmounts at once. */}
      {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25 }}
            onClick={() => setOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Talent Hack certificate"
            className="fixed inset-0 z-[60] flex items-center justify-center bg-ink-950/90 p-4 backdrop-blur-md sm:p-8"
          >
            <button
              onClick={() => setOpen(false)}
              aria-label="Close certificate"
              className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/[0.06] text-neutral-200 transition-colors hover:border-white/35 hover:text-white sm:right-6 sm:top-6"
            >
              <X size={18} />
            </button>

            <motion.img
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.35, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              src={credential.image}
              alt={`${credential.kind} awarded to Abhishek Jha for ${credential.event}, ${credential.issuer}`}
              className="max-h-full w-auto max-w-full rounded-lg shadow-2xl"
            />
          </motion.div>
      )}
    </>
  )
}
