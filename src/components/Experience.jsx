import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { experience } from '../data/content'
import { Reveal, SectionHeading } from './ui'

export default function Experience() {
  const trackRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 75%', 'end 55%'],
  })
  // The vertical rule fills in as the section scrolls past.
  const fill = useSpring(useTransform(scrollYProgress, [0, 1], [0, 1]), {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  })

  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="container-x relative">
        <SectionHeading
          index="02"
          eyebrow="Experience"
          title="Where the systems ship"
          blurb="Roles where the work went to real users — public-facing government platforms and production backends."
        />

        <div ref={trackRef} className="relative">
          {/* rail */}
          <div className="absolute left-[7px] top-2 hidden h-full w-px bg-white/[0.08] sm:block" />
          <motion.div
            style={{ scaleY: fill }}
            className="absolute left-[7px] top-2 hidden h-full w-px origin-top bg-gradient-to-b from-cyanx via-violetx to-transparent sm:block"
          />

          <div className="space-y-14 sm:space-y-20">
            {experience.map((job, i) =>
              job.compact ? (
                <Reveal key={job.org} delay={i * 0.06}>
                  {/* Label the shorter roles once, above the first of them. */}
                  {!experience[i - 1]?.compact && (
                    <p className="label mb-6 sm:pl-12">Earlier</p>
                  )}
                  <article className="relative sm:pl-12">
                    <span className="absolute left-[3px] top-2.5 hidden h-2 w-2 rounded-full border border-white/25 bg-ink-950 sm:block" />
                    <div className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-1">
                      <p className="text-[15px] text-neutral-200">
                        {job.role}
                        <span className="text-neutral-500"> · {job.org}</span>
                      </p>
                      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-600">
                        {job.period}
                      </span>
                    </div>
                    <p className="mt-1 text-[13px] text-neutral-500">{job.sub}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {job.stack.map((s) => (
                        <span key={s} className="chip">
                          {s}
                        </span>
                      ))}
                    </div>
                  </article>
                </Reveal>
              ) : (
              <Reveal key={job.org} delay={i * 0.06}>
                <article className="relative sm:pl-12">
                  {/* node */}
                  <span className="absolute left-0 top-2 hidden sm:block">
                    <span
                      className={`relative grid h-[15px] w-[15px] place-items-center rounded-full border ${
                        job.current
                          ? 'border-cyanx/60 bg-ink-950'
                          : 'border-white/20 bg-ink-950'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          job.current
                            ? 'bg-gradient-to-br from-cyanx to-violetx'
                            : 'bg-neutral-600'
                        }`}
                      />
                      {job.current && (
                        <span className="absolute inset-0 animate-ping rounded-full border border-cyanx/40" />
                      )}
                    </span>
                  </span>

                  {/* header */}
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                    <div className="min-w-0">
                      <h3 className="font-display text-xl font-semibold leading-snug text-white sm:text-2xl">
                        {job.role}
                      </h3>
                      <p className="mt-1.5 text-[15px] text-neutral-300">{job.org}</p>
                      <p className="mt-1 text-[13px] leading-relaxed text-neutral-500">{job.sub}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      {job.current && (
                        <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.15em] text-emerald-300">
                          Now
                        </span>
                      )}
                      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-500">
                        {job.period}
                      </span>
                    </div>
                  </div>

                  {/* bullets */}
                  <ul className="mt-7 space-y-3.5">
                    {job.points.map((p, j) => (
                      <li key={j} className="group flex gap-3.5">
                        <span className="mt-[9px] h-px w-4 shrink-0 bg-white/20 transition-all duration-300 group-hover:w-6 group-hover:bg-cyanx/70" />
                        <span className="text-[14.5px] leading-relaxed text-neutral-400 transition-colors duration-300 group-hover:text-neutral-300">
                          {p}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* stack */}
                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {job.stack.map((s) => (
                      <span key={s} className="chip">
                        {s}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
