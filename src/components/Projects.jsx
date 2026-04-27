import { projects } from '../data/resumeData.js'
import SectionHeader from './SectionHeader.jsx'

export default function Projects() {
  return (
    <section id="projects" className="pt-2.5 pb-16 md:pb-20">
      <div className="container-x">
        <SectionHeader
          n="03"
          eyebrow="Projects"
          title="Side work that ships."
          sub="Built end-to-end on my own time. Code lives on GitHub."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {projects.map((p) => (
            <ProjectCard key={p.name} project={p} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ project: p }) {
  return (
    <article className="surface card-hover group relative overflow-hidden p-6 md:p-7">
      <span className="card-accent" />
      {/* Subtle hover glow */}
      <div className="pointer-events-none absolute -top-px -right-px h-32 w-32 rounded-full bg-amber/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />

      {/* Top row: title + arrow */}
      <header className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="font-mono text-[10px] uppercase tracking-wider text-amber">
              ./project
            </span>
            <span className="h-px flex-1 bg-ink-800" />
          </div>
          <h3 className="font-display text-2xl md:text-[28px] font-semibold tracking-tight text-ink-50">
            {p.name}
          </h3>
          <p className="mt-1.5 text-ink-300">{p.blurb}</p>
        </div>
        <a
          href={p.link}
          aria-label={`Open ${p.name}`}
          className="grid h-9 w-9 shrink-0 place-items-center rounded-md border border-ink-700 bg-ink-900 text-ink-300 transition-all group-hover:border-amber group-hover:text-amber group-hover:rotate-[-45deg]"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M3 7h8m0 0L7 3m4 4l-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </header>

      {/* Description */}
      <p className="mt-5 text-[14.5px] leading-relaxed text-ink-300">{p.description}</p>

      {/* Metrics row — small ascii-style boxes */}
      <div className="mt-6 grid grid-cols-3 divide-x divide-ink-800 border border-ink-800 rounded-md overflow-hidden">
        {p.metrics.map((m) => (
          <div key={m.k} className="px-3 py-3 bg-ink-900/40">
            <div className="font-mono text-[10px] uppercase tracking-wider text-ink-500">
              {m.k}
            </div>
            <div className="mt-1 font-mono text-sm text-amber font-semibold">{m.v}</div>
          </div>
        ))}
      </div>

      {/* Stack */}
      <div className="mt-5 flex flex-wrap gap-1.5">
        {p.stack.map((s) => (
          <span
            key={s}
            className="rounded-md bg-ink-850 border border-ink-800 px-2 py-1 font-mono text-[11px] text-ink-300"
          >
            {s}
          </span>
        ))}
      </div>
    </article>
  )
}
