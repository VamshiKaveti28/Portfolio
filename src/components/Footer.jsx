import { profile } from '../data/resumeData.js'

const NAV_LINKS = [
  { href: '#about',      label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects',   label: 'Projects' },
  { href: '#skills',     label: 'Stack' },
  { href: '#contact',    label: 'Contact' },
]

export default function Footer() {
  return (
    <footer className="border-t border-ink-800 bg-ink-950">
      <div className="container-x py-14 md:py-16">
        {/* Top: brand + nav + connect */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-5">
            <a href="#top" className="inline-flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-md border border-ink-700 bg-ink-900 font-mono text-[13px] font-semibold text-amber">
                VK
              </span>
              <span className="flex flex-col leading-tight">
                <span className="font-display text-[15px] text-ink-50 font-semibold">
                  {profile.name}
                </span>
                <span className="font-mono text-[10px] tracking-wider text-ink-400 uppercase">
                  {profile.role}
                </span>
              </span>
            </a>

            <p className="mt-5 text-ink-300 text-[14px] leading-relaxed max-w-md">
              Building reliable backend systems for fintech and logistics.
              Always open to conversations about distributed systems and clean APIs.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 font-mono text-[12px] text-ink-300">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-live opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-live" />
              </span>
              {profile.status.label}
            </div>
          </div>

          {/* Navigate */}
          <div className="md:col-span-3">
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-ink-400 mb-4">
              Navigate
            </h4>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="font-mono text-[13px] text-ink-300 hover:text-amber transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-4">
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-ink-400 mb-4">
              Connect
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="font-mono text-[13px] text-ink-300 hover:text-amber transition-colors break-all"
                >
                  {profile.email}
                </a>
              </li>
              <li>
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[13px] text-ink-300 hover:text-amber transition-colors"
                >
                  GitHub ↗
                </a>
              </li>
              <li>
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[13px] text-ink-300 hover:text-amber transition-colors"
                >
                  LinkedIn ↗
                </a>
              </li>
              <li>
                <a
                  href={profile.links.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[13px] text-ink-300 hover:text-amber transition-colors"
                >
                  Resume ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

      </div>
    </footer>
  )
}
