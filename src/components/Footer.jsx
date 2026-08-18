import { ArrowUp } from 'lucide-react'
import { profile, socials } from '../data/content'

export default function Footer() {
  const toTop = (e) => {
    e.preventDefault()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative border-t border-white/[0.07]">
      <div className="container-x flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-sm font-semibold text-neutral-200">{profile.name}</p>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-600">
            {profile.role} · {profile.location}
          </p>
        </div>

        <div className="flex items-center gap-6">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer noopener"
              className="font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-500 transition-colors hover:text-white"
            >
              {s.short}
            </a>
          ))}
          <a
            href="#top"
            onClick={toTop}
            aria-label="Back to top"
            className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-neutral-400 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/30 hover:text-white"
          >
            <ArrowUp size={15} />
          </a>
        </div>
      </div>

      <div className="container-x pb-8">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-700">
          © {new Date().getFullYear()} — Built with React, Three.js & too much coffee
        </p>
      </div>
    </footer>
  )
}
