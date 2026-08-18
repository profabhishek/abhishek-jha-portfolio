import { marqueeItems } from '../data/content'

export default function Marquee() {
  // Rendered twice so the -50% keyframe loops seamlessly.
  const row = [...marqueeItems, ...marqueeItems]

  return (
    <div className="relative border-y border-white/[0.06] bg-white/[0.015] py-5">
      <div
        className="flex overflow-hidden"
        style={{
          maskImage: 'linear-gradient(90deg, transparent, black 12%, black 88%, transparent)',
          WebkitMaskImage:
            'linear-gradient(90deg, transparent, black 12%, black 88%, transparent)',
        }}
      >
        <div className="flex w-max animate-marquee items-center gap-10 pr-10 sm:gap-14 sm:pr-14">
          {row.map((item, i) => (
            <span key={`${item}-${i}`} className="flex shrink-0 items-center gap-10 sm:gap-14">
              <span className="whitespace-nowrap font-mono text-xs uppercase tracking-[0.2em] text-neutral-500 transition-colors sm:text-sm">
                {item}
              </span>
              <span className="h-1 w-1 shrink-0 rounded-full bg-gradient-to-br from-cyanx to-violetx" />
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
