import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Check, Copy, Mail, Phone } from 'lucide-react'
import { profile, socials } from '../data/content'
import { Aura, Magnetic, Reveal } from './ui'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
    } catch {
      // Clipboard API can be blocked (insecure origin, permissions) — fall back.
      const ta = document.createElement('textarea')
      ta.value = profile.email
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <Aura />
      <div className="container-x relative">
        <div className="relative overflow-hidden rounded-[28px] border border-white/[0.08] bg-gradient-to-b from-white/[0.05] to-white/[0.015] px-6 py-14 text-center sm:px-12 sm:py-20">
          {/* decorative grid inside the panel */}
          <div
            aria-hidden
            className="grid-bg pointer-events-none absolute inset-0 opacity-40"
            style={{
              maskImage: 'radial-gradient(ellipse 60% 60% at 50% 50%, black, transparent 75%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 60% 60% at 50% 50%, black, transparent 75%)',
            }}
          />

          <div className="relative">
            <Reveal>
              <span className="label">05 — Contact</span>
            </Reveal>

            <Reveal delay={0.08}>
              <h2 className="mx-auto mt-5 max-w-3xl font-display text-3xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
                Let&apos;s build something that
                <span className="accent-text"> survives production.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mx-auto mt-6 max-w-xl text-[15px] leading-relaxed text-neutral-400 sm:text-base">
                Open to AI engineering roles and interesting problems in retrieval, agents and
                applied LLM systems. The fastest way to reach me is email.
              </p>
            </Reveal>

            {/* email row */}
            <Reveal delay={0.24}>
              <div className="mx-auto mt-10 flex max-w-xl flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center">
                <Magnetic strength={0.18}>
                  <a href={`mailto:${profile.email}`} className="btn-primary w-full sm:w-auto">
                    <Mail size={16} />
                    {profile.email}
                  </a>
                </Magnetic>

                <button
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="btn-ghost relative justify-center"
                >
                  {/* Changing the key remounts the span, which replays the
                      enter animation — no AnimatePresence exit to stall on. */}
                  <motion.span
                    key={copied ? 'done' : 'copy'}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className={`flex items-center gap-2 ${copied ? 'text-emerald-300' : ''}`}
                  >
                    {copied ? <Check size={15} /> : <Copy size={15} />}
                    {copied ? 'Copied' : 'Copy'}
                  </motion.span>
                </button>
              </div>
            </Reveal>

            {/* secondary contact */}
            <Reveal delay={0.32}>
              <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
                <a
                  href={`tel:${profile.phone.replace(/\s/g, '')}`}
                  className="group flex items-center gap-2 text-sm text-neutral-400 transition-colors hover:text-white"
                >
                  <Phone size={14} className="text-neutral-600 group-hover:text-cyanx" />
                  {profile.phone}
                </a>
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group flex items-center gap-1.5 text-sm text-neutral-400 transition-colors hover:text-white"
                  >
                    {s.label}
                    <ArrowUpRight
                      size={13}
                      className="opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100"
                    />
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
