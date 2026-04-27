import { skills } from '../data/resumeData.js'
import SectionHeader from './SectionHeader.jsx'

export default function Skills() {
  return (
    <section id="skills" className="pt-2.5 pb-16 md:pb-20 bg-ink-900/40 border-y border-ink-800">
      <div className="container-x">
        <SectionHeader
          n="04"
          eyebrow="Stack"
          title="Tools I reach for."
          sub="Heavy on the JVM and AWS. Comfortable across the stack when the work needs it."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {skills.map((s, i) => (
            <StackCard
              key={s.group}
              n={String(i + 1).padStart(2, '0')}
              group={s.group}
              items={s.items}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function StackCard({ n, group, items }) {
  const [primary, ...rest] = items
  return (
    <div className="group relative surface card-hover p-5 md:p-6 overflow-hidden">
      {/* Top accent bar — animates on hover */}
      <span className="card-accent" />

      {/* Header row: index + group title */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-[11px] text-amber/70 tracking-wider">
            {n}
          </span>
          <span className="hairline flex-1 w-6" />
          <h3 className="font-mono text-[12px] uppercase tracking-[0.18em] text-ink-100 font-semibold">
            {group}
          </h3>
        </div>
        <span className="font-mono text-[10px] text-ink-500 tabular-nums">
          {String(items.length).padStart(2, '0')}
        </span>
      </div>

      {/* Primary / featured tool */}
      <div className="mb-3.5">
        <div className="inline-flex items-center gap-2 rounded-md border border-amber/30 bg-amber/5 px-2.5 py-1.5 font-mono text-[12.5px] text-amber transition-colors group-hover:border-amber/50 group-hover:bg-amber/10">
          <span className="h-1.5 w-1.5 rounded-full bg-amber" />
          {primary}
        </div>
      </div>

      {/* Remaining items as chips */}
      <ul className="flex flex-wrap gap-1.5">
        {rest.map((it) => (
          <li
            key={it}
            className="rounded-md border border-ink-800 bg-ink-900/70 px-2 py-1 font-mono text-[11.5px] text-ink-300 transition-colors hover:border-ink-600 hover:text-ink-100"
          >
            {it}
          </li>
        ))}
      </ul>
    </div>
  )
}
