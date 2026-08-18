import { motion } from 'framer-motion'
import { profile, focus } from '../data/content'
import { Aura, Reveal, SectionHeading, TiltCard } from './ui'

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <Aura />
      <div className="container-x relative">
        <SectionHeading
          index="01"
          eyebrow="About"
          title={
            <>
              Production AI, not
              <br className="hidden sm:block" /> <span className="accent-text">demo AI.</span>
            </>
          }
        />

        <div className="grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          {/* narrative */}
          <div className="space-y-6">
            {profile.summary.map((para, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p
                  className={`leading-relaxed ${
                    i === 0
                      ? 'text-lg text-neutral-200 sm:text-xl sm:leading-relaxed'
                      : 'text-[15px] text-neutral-400 sm:text-base'
                  }`}
                >
                  {para}
                </p>
              </Reveal>
            ))}

            <Reveal delay={0.3}>
              <div className="mt-10 flex flex-wrap items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
                <div className="flex -space-x-2">
                  {['🇮🇳', '🏛️', '🤖'].map((e) => (
                    <span
                      key={e}
                      className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-ink-900 text-sm"
                    >
                      {e}
                    </span>
                  ))}
                </div>
                <p className="flex-1 text-sm leading-relaxed text-neutral-400">
                  Currently shipping LLM systems for{' '}
                  <span className="text-neutral-100">Government of India</span> platforms under the
                  Ministry of External Affairs.
                </p>
              </div>
            </Reveal>
          </div>

          {/* focus areas */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {focus.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7, delay: i * 0.09, ease: [0.16, 1, 0.3, 1] }}
              >
                <TiltCard tilt={4} className="h-full">
                  <div className="glass glass-hover h-full rounded-2xl p-6">
                    <div className="mb-4 flex items-start justify-between gap-3">
                      <h3 className="font-display text-base font-semibold leading-snug text-white">
                        {f.title}
                      </h3>
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-cyanx to-violetx" />
                    </div>
                    <p className="text-[13.5px] leading-relaxed text-neutral-400">{f.body}</p>
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {f.tags.map((t) => (
                        <span key={t} className="chip">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
