import { useEffect, useState } from 'react'

const NAV_LINKS = [
  { href: '#about',      label: 'About',      n: '01' },
  { href: '#experience', label: 'Experience', n: '02' },
  { href: '#projects',   label: 'Projects',   n: '03' },
  { href: '#skills',     label: 'Stack',      n: '04' },
  { href: '#contact',    label: 'Contact',    n: '05' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-ink-950/80 backdrop-blur-md border-b border-ink-800'
          : 'bg-transparent'
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between">
        {/* Logo / monogram */}
        <a href="#top" className="group flex items-center gap-3">
          <span className="grid h-8 w-8 place-items-center rounded-md border border-ink-700 bg-ink-900 font-mono text-[13px] font-semibold text-amber transition-colors group-hover:border-amber/60">
            VK
          </span>
          <span className="hidden sm:flex flex-col leading-tight">
            <span className="font-mono text-[13px] text-ink-100">vamshi.dev</span>
            <span className="font-mono text-[10px] tracking-wider text-ink-400 uppercase">
              backend engineer
            </span>
          </span>
        </a>

        {/* Desktop links */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group flex items-center gap-2 rounded-md px-3 py-2 text-sm text-ink-300 transition-colors hover:text-ink-50"
            >
              <span className="font-mono text-[10px] text-ink-500 group-hover:text-amber transition-colors">
                {l.n}
              </span>
              <span>{l.label}</span>
            </a>
          ))}
        </nav>

        {/* CTA */}
        <a
          href="#contact"
          className="hidden md:inline-flex items-center gap-2 rounded-md border border-amber/40 bg-amber/10 px-4 py-2 text-sm font-medium text-amber transition-all hover:border-amber hover:bg-amber/15"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-live opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-live" />
          </span>
          Available
        </a>

        {/* Mobile menu button */}
        <button
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="md:hidden grid h-9 w-9 place-items-center rounded-md border border-ink-700 bg-ink-900 text-ink-200"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path
              d={open ? 'M3 3l10 10M13 3L3 13' : 'M2 4h12M2 8h12M2 12h12'}
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      {/* Mobile menu drawer */}
      {open && (
        <div className="md:hidden border-t border-ink-800 bg-ink-950/95 backdrop-blur-md">
          <div className="container-x py-3 flex flex-col">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 py-2.5 text-ink-200"
              >
                <span className="font-mono text-[10px] text-ink-500">{l.n}</span>
                <span>{l.label}</span>
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
