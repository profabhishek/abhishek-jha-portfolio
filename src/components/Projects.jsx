import { motion } from 'framer-motion'
import { ArrowUpRight, Award, Github, Lock } from 'lucide-react'
import { projects } from '../data/content'
import { Reveal, SectionHeading, TiltCard } from './ui'
import Certificate from './Certificate'

export default function Projects() {
  return (
    <section id="work" className="relative py-24 sm:py-32">
      {/* section wash */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-1/4 h-[500px] bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(139,92,246,0.09),transparent_70%)]"
      />
      <div className="container-x relative">
        <SectionHeading
          index="03"
          eyebrow="Selected Work"
          title="AI projects"
          blurb="Two systems built to answer the harder question — not can an LLM do this, but can you defend the output afterwards."
        />

        <div className="space-y-6 sm:space-y-8">
          {projects.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08}>
              <TiltCard tilt={2.5}>
                <article className="glass glass-hover group relative overflow-hidden rounded-3xl p-6 sm:p-9 lg:p-11">
                  {/* big ghost index */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -right-3 -top-8 select-none font-display text-[7rem] font-bold leading-none text-white/[0.028] transition-all duration-700 group-hover:text-white/[0.05] sm:-right-2 sm:text-[10rem]"
                  >
                    {p.index}
                  </span>

                  <div className="relative grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.35fr)] lg:gap-14">
                    {/* left: identity */}
                    <div>
                      <span className="label">{p.kicker}</span>
                      <h3 className="mt-3 font-display text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl">
                        {p.name}
                      </h3>
                      <p className="mt-3 text-[15px] leading-relaxed accent-text">{p.blurb}</p>

                      {p.award && (
                        <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#E20074]/30 bg-[#E20074]/10 px-3 py-1">
                          <Award size={13} className="text-[#FF5FA8]" />
                          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#FF8FC3]">
                            {p.award}
                          </span>
                        </div>
                      )}

                      <div className="mt-7 flex flex-wrap gap-1.5">
                        {p.stack.map((s) => (
                          <span key={s} className="chip">
                            {s}
                          </span>
                        ))}
                      </div>

                      <div className="mt-8">
                        {p.link ? (
                          <a
                            href={p.link}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.04] px-4 py-2 text-sm text-neutral-200 transition-all duration-300 hover:border-white/30 hover:bg-white/[0.08] hover:text-white"
                          >
                            <Github size={15} />
                            View source
                            <ArrowUpRight
                              size={14}
                              className="transition-transform duration-300 group-hover:translate-x-0.5"
                            />
                          </a>
                        ) : (
                          <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.07] px-4 py-2 text-sm text-neutral-500">
                            <Lock size={14} />
                            Private repository
                          </span>
                        )}
                      </div>
                    </div>

                    {/* right: what it does */}
                    <div className="space-y-5 lg:border-l lg:border-white/[0.07] lg:pl-14">
                      {p.points.map((point, j) => (
                        <motion.div
                          key={j}
                          initial={{ opacity: 0, y: 14 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, margin: '-40px' }}
                          transition={{ duration: 0.6, delay: 0.1 + j * 0.08 }}
                          className="flex gap-4"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-cyanx to-violetx" />
                          <p className="text-[14.5px] leading-relaxed text-neutral-400">{point}</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        {/* Hackathon credential behind TelcoPilot */}
        <Certificate />

        <Reveal delay={0.15}>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] px-6 py-5">
            <p className="text-sm text-neutral-400">
              More experiments, utilities and half-finished ideas live on GitHub.
            </p>
            <a
              href="https://github.com/profabhishek"
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 text-sm text-neutral-200 transition-colors hover:text-white"
            >
              <Github size={15} />
              @profabhishek
              <ArrowUpRight size={14} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
