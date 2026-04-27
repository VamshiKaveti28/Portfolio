import { experience } from '../data/resumeData.js'
import SectionHeader from './SectionHeader.jsx'

export default function Experience() {
  return (
    <section id="experience" className="pt-2.5 pb-16 md:pb-20 bg-ink-900/40 border-y border-ink-800">
      <div className="container-x">
        <SectionHeader
          n="02"
          eyebrow="Experience"
          title="A trail of shipped systems."
          sub="Six years across fintech, insurance, and logistics — building services that hold up in production."
        />

        <div className="relative">
          {/* Vertical rail */}
          <div className="absolute left-[15px] md:left-[22px] top-3 bottom-3 w-px bg-gradient-to-b from-amber/40 via-ink-700 to-transparent" />

          <ol className="space-y-8">
            {experience.map((job, i) => (
              <li key={`${job.company}-${i}`} className="relative pl-12 md:pl-16">
                {/* Node */}
                <span
                  className={`absolute left-[7px] md:left-[14px] top-7 h-[18px] w-[18px] rounded-full border-2 ${
                    job.current
                      ? 'border-amber bg-ink-950 shadow-[0_0_0_4px_rgba(232,184,107,0.12)]'
                      : 'border-ink-600 bg-ink-900'
                  }`}
                >
                  {job.current && (
                    <span className="absolute inset-0.5 rounded-full bg-amber animate-pulse-soft" />
                  )}
                </span>

                <article className="group relative surface card-hover p-5 md:p-6 overflow-hidden">
                  <span className="card-accent" />
                  {/* Header row */}
                  <header className="flex flex-col md:flex-row md:items-start md:justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <h3 className="font-display text-xl md:text-2xl font-semibold text-ink-50 tracking-tight">
                          {job.role}
                        </h3>
                        <span className="text-ink-500">·</span>
                        <span className="text-amber text-base md:text-lg font-medium">
                          {job.company}
                        </span>
                        {job.current && (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-live/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-live border border-live/30">
                            <span className="h-1.5 w-1.5 rounded-full bg-live" />
                            current
                          </span>
                        )}
                      </div>
                      <div className="mt-1 flex items-center gap-3 font-mono text-xs text-ink-400">
                        <span>{job.location}</span>
                        <span className="text-ink-600">·</span>
                        <span>{job.period}</span>
                      </div>
                    </div>
                  </header>

                  {/* Summary */}
                  <p className="mt-4 text-ink-200 leading-relaxed text-[15px]">
                    {job.summary}
                  </p>

                  {/* Bullets — styled like commit lines */}
                  <ul className="mt-5 space-y-2.5 font-mono text-[13px] leading-6">
                    {job.bullets.map((b, j) => (
                      <li key={j} className="flex items-start gap-3 text-ink-300">
                        <span className="text-amber mt-[3px] shrink-0">+</span>
                        <span className="text-ink-200 [&>span]:text-amber [&>span]:font-semibold">
                          {b}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* Stack tags */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {job.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded-md border border-ink-700 bg-ink-850 px-2 py-1 font-mono text-[11px] text-ink-300"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
