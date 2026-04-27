import { profile, stats } from '../data/resumeData.js'

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-24 pb-16 md:pt-28 md:pb-20">
      {/* Layered background: faint grid + radial spotlight */}
      <div className="pointer-events-none absolute inset-0 bg-grid-soft opacity-60" />
      <div className="pointer-events-none absolute inset-0 spotlight" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber/30 to-transparent" />

      <div className="container-x relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: textual hero */}
          <div className="lg:col-span-7 stagger">
            {/* Status pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-ink-800 bg-ink-900/60 px-3 py-1 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-live opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-live" />
              </span>
              <span className="font-mono text-[11px] tracking-wider uppercase text-ink-300">
                {profile.status.label}
              </span>
            </div>

            {/* Friendly greeting */}
            <div className="mt-6 font-mono text-[13px] text-ink-400">
              <span className="text-amber">$</span> hi there, I'm
            </div>

            {/* Display heading */}
            <h1 className="mt-2 font-display font-semibold text-ink-50 tracking-tightest leading-[0.95] text-[3rem] sm:text-[4.25rem] md:text-[5.25rem]">
              {profile.name.split(' ')[0]}
              <br />
              <span className="text-amber">{profile.name.split(' ')[1]}.</span>
            </h1>

            {/* Role */}
            <p className="mt-6 max-w-xl text-lg md:text-xl text-ink-200 leading-relaxed">
              A {profile.role.toLowerCase()} who likes building the quiet,
              reliable parts of the internet — APIs, pipelines, and platforms
              that just work.
            </p>

            {/* Warm summary — plain language, not a doc-comment */}
            <div className="mt-8 max-w-2xl space-y-4 text-ink-300 text-[15px] leading-relaxed">
              <p>
                For the last few years I've been building backend systems for
                <span className="text-ink-100"> fintech and logistics</span> —
                the kind that quietly handle millions of transactions and
                shipments without anyone noticing. That's the goal, anyway.
              </p>
              <p>
                I work mostly in <span className="text-ink-100">Java + Spring Boot</span>,
                live in <span className="text-ink-100">AWS</span>, and care about
                the unglamorous things: clear APIs, observable services, and code
                that still makes sense at 3am.
              </p>
            </div>

            {/* CTA row */}
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="card-hover group inline-flex items-center gap-2 rounded-md bg-amber px-5 py-3 text-sm font-medium text-ink-950 hover:bg-amber-400"
              >
                See my work
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="transition-transform group-hover:translate-x-0.5">
                  <path d="M3 7h8m0 0L7 3m4 4l-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <a
                href="#contact"
                className="card-hover inline-flex items-center gap-2 rounded-md border border-ink-700 bg-ink-900/60 px-5 py-3 text-sm text-ink-100 backdrop-blur-sm hover:bg-ink-800"
              >
                Say hi
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="ml-1 hidden sm:inline-flex items-center gap-2 px-2 py-3 font-mono text-[12px] text-ink-400 hover:text-amber transition-colors"
              >
                <span className="text-amber">↵</span>
                <span className="link-underline">{profile.email}</span>
              </a>
            </div>
          </div>

          {/* Right: terminal-style "system" widget */}
          <div className="lg:col-span-5 stagger">
            <SystemPanel />
          </div>
        </div>

        {/* Stats strip */}
        <div className="mt-20 md:mt-24 grid grid-cols-2 md:grid-cols-4 border-t border-ink-800">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`px-5 py-6 ${i !== 0 ? 'md:border-l border-ink-800' : ''} ${
                i % 2 === 1 ? 'border-l border-ink-800 md:border-l' : ''
              }`}
            >
              <div className="flex items-baseline gap-2">
                <span className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-ink-50">
                  {s.value}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-amber">
                  {s.unit}
                </span>
              </div>
              <p className="mt-2 text-sm text-ink-400 leading-snug">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* The little "operational status" panel — a deliberate, distinctive element.
   Resembles a service health board / CLI output. */
function SystemPanel() {
  return (
    <div className="surface overflow-hidden">
      {/* Title bar */}
      <div className="flex items-center justify-between border-b border-ink-800 bg-ink-850 px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-ink-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-ink-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-ink-700" />
        </div>
        <span className="font-mono text-[11px] tracking-wider uppercase text-ink-400">
          ~/about-me
        </span>
        <span className="font-mono text-[11px] text-live">● online</span>
      </div>

      {/* Body */}
      <div className="px-5 py-5 font-mono text-[12.5px] leading-7 text-ink-200">
        <Row k="i'm a"        v="backend engineer" highlight />
        <Row k="working on"   v="shipment platforms" />
        <Row k="before that"  v="fintech & insurance" />
        <Row k="favorite"     v="Java, Spring, AWS" />
        <Row k="also know"    v="Python, PostgreSQL" />
        <Row k="based in"     v="United States" />

        <div className="my-3 border-t border-dashed border-ink-800" />

        <div className="text-ink-400 mb-1">// some things I've shipped</div>
        <div className="flex items-center gap-2 text-ink-300">
          <span className="text-amber">→</span>
          <span>uptime in prod</span>
          <span className="ml-auto text-live">99%+</span>
        </div>
        <div className="flex items-center gap-2 text-ink-300">
          <span className="text-amber">→</span>
          <span>p95 latency</span>
          <span className="ml-auto text-ink-100">230ms</span>
        </div>
        <div className="flex items-center gap-2 text-ink-300">
          <span className="text-amber">→</span>
          <span>daily txns</span>
          <span className="ml-auto text-ink-100">15K – 20K</span>
        </div>

        <a
          href="#contact"
          className="mt-4 flex items-center gap-2 text-ink-200 hover:text-amber transition-colors"
        >
          <span className="text-amber">$</span>
          <span>say hi →</span>
          <span className="inline-block h-3.5 w-1.5 bg-amber animate-blink" />
        </a>
      </div>
    </div>
  )
}

function Row({ k, v, highlight }) {
  return (
    <div className="flex items-baseline gap-3">
      <span className="text-ink-500 w-28 shrink-0">{k}</span>
      <span className="text-ink-600">—</span>
      <span className={highlight ? 'text-amber' : 'text-ink-100'}>{v}</span>
    </div>
  )
}
