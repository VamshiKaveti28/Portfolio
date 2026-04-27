export default function SectionHeader({ n, eyebrow, title, sub }) {
  return (
    <div className="mb-12 md:mb-16">
      <div className="flex items-center gap-3">
        <span className="font-mono text-amber text-sm">{n}</span>
        <span className="section-eyebrow">{eyebrow}</span>
        <span className="hairline flex-1" />
      </div>
      <h2 className="mt-5 font-display font-semibold tracking-tight text-ink-50 text-4xl md:text-5xl leading-[1.05]">
        {title}
      </h2>
      {sub && <p className="mt-3 max-w-2xl text-ink-300 text-base md:text-lg">{sub}</p>}
    </div>
  )
}
