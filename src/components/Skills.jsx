import { motion } from 'framer-motion'
import { GraduationCap, Sparkles } from 'lucide-react'
import { education, interests, skills } from '../data/content'
import { Reveal, SectionHeading } from './ui'

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="container-x relative">
        <SectionHeading
          index="04"
          eyebrow="Toolkit"
          title="What I build with"
          blurb="The stack behind the retrieval layers, the agents and the servers they run on."
        />

        <div className="grid gap-px overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.06] sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, gi) => (
            <motion.div
              key={group.group}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: gi * 0.07 }}
              className="group relative bg-ink-950 p-6 transition-colors duration-500 hover:bg-ink-900 sm:p-7"
            >
              <div className="mb-5 flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-br from-cyanx to-violetx" />
                <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-300">
                  {group.group}
                </h3>
              </div>
              <ul className="flex flex-wrap gap-1.5">
                {group.items.map((item, i) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, scale: 0.92 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: gi * 0.06 + i * 0.025 }}
                  >
                    <span className="chip !text-neutral-300">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}

          {/* education + interests share the last cell(s) */}
          <Reveal className="bg-ink-950 p-6 sm:p-7">
            <div className="mb-5 flex items-center gap-2.5">
              <GraduationCap size={14} className="text-cyanx" />
              <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-300">
                Education
              </h3>
            </div>
            <p className="text-[15px] font-medium leading-snug text-white">{education.degree}</p>
            <p className="mt-1.5 text-[13px] leading-relaxed text-neutral-400">
              {education.school}
            </p>
            <div className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-500">
              {education.period}
            </div>
          </Reveal>

          <Reveal className="bg-ink-950 p-6 sm:col-span-2 sm:p-7 lg:col-span-2">
            <div className="mb-5 flex items-center gap-2.5">
              <Sparkles size={14} className="text-violetx" />
              <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-300">
                Outside the terminal
              </h3>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-3">
              {interests.map((it) => (
                <span key={it} className="text-[14px] text-neutral-400">
                  {it}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
