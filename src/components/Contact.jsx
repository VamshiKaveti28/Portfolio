import { useState } from 'react'
import { profile } from '../data/resumeData.js'
import SectionHeader from './SectionHeader.jsx'

export default function Contact() {
  return (
    <section id="contact" className="relative pt-2.5 pb-16 md:pb-20 overflow-hidden">
      {/* Subtle decorative spotlight */}
      <div className="pointer-events-none absolute inset-0 spotlight opacity-60" />
      <div className="container-x relative">
        <SectionHeader
          n="05"
          eyebrow="Contact"
          title="Open a connection."
          sub="Best reached by email. I read every message and reply within a day or two."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Big CTA panel with primary contacts */}
          <div className="lg:col-span-7">
            <div className="surface p-7 md:p-9">
              <div className="font-mono text-[11px] tracking-wider uppercase text-amber mb-5">
                $ contact --primary
              </div>

              <CopyRow
                label="Email"
                value={profile.email}
                href={`mailto:${profile.email}`}
              />
              <div className="my-5 hairline" />
              <CopyRow
                label="Phone"
                value={profile.phone}
                href={`tel:${profile.phone.replace(/[^0-9+]/g, '')}`}
              />

              <a
                href={`mailto:${profile.email}?subject=${encodeURIComponent('Hi Vamshi — opportunity')}`}
                className="card-hover mt-8 group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-md bg-amber px-6 py-3.5 text-[15px] font-medium text-ink-950 hover:bg-amber-400"
              >
                Send an email
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="transition-transform group-hover:translate-x-0.5">
                  <path d="M3 7h8m0 0L7 3m4 4l-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Side panel — links and "what I'm looking for" */}
          <aside className="lg:col-span-5 space-y-4">
            <div className="surface p-6">
              <div className="label-mono mb-3">// elsewhere</div>
              <SocialLink
                icon={<GithubIcon />}
                label="GitHub"
                handle="@vamshikaveti"
                href={profile.links.github}
              />
              <SocialLink
                icon={<LinkedInIcon />}
                label="LinkedIn"
                handle="vamshi-kaveti"
                href={profile.links.linkedin}
              />
              <SocialLink
                icon={<DocIcon />}
                label="Resume (PDF)"
                handle="download"
                href={profile.links.resume}
                last
              />
            </div>

            <div className="surface p-6">
              <div className="label-mono mb-3">// open to</div>
              <ul className="space-y-2 text-[14px] text-ink-200">
                <Pill>Senior backend / platform engineer roles</Pill>
                <Pill>Distributed systems, fintech, logistics</Pill>
                <Pill>Remote or US-based hybrid</Pill>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}

/* Copy-to-clipboard row for email & phone */
function CopyRow({ label, value, href }) {
  const [copied, setCopied] = useState(false)

  const copy = async (e) => {
    e.preventDefault()
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      // fallback: open the link
      window.location.href = href
    }
  }

  return (
    <div className="flex items-center justify-between gap-4 flex-wrap">
      <div className="min-w-0">
        <div className="label-mono">{label}</div>
        <a
          href={href}
          className="block mt-1 font-display text-2xl md:text-[28px] font-medium text-ink-50 tracking-tight hover:text-amber transition-colors break-all"
        >
          {value}
        </a>
      </div>
      <button
        onClick={copy}
        className="card-hover inline-flex items-center gap-2 rounded-md border border-ink-700 bg-ink-900 px-3.5 py-2 font-mono text-[12px] text-ink-200 hover:text-amber"
      >
        {copied ? (
          <>
            <CheckIcon /> copied
          </>
        ) : (
          <>
            <CopyIcon /> copy
          </>
        )}
      </button>
    </div>
  )
}

function SocialLink({ icon, label, handle, href, last }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`flex items-center gap-3 py-3 group ${!last ? 'border-b border-ink-800' : ''}`}
    >
      <span className="grid h-9 w-9 place-items-center rounded-md border border-ink-700 bg-ink-850 text-ink-300 transition-colors group-hover:text-amber group-hover:border-amber/40">
        {icon}
      </span>
      <span className="flex-1">
        <span className="block text-sm text-ink-100">{label}</span>
        <span className="block font-mono text-[11px] text-ink-400">{handle}</span>
      </span>
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-ink-500 transition-all group-hover:text-amber group-hover:translate-x-0.5">
        <path d="M3 7h8m0 0L7 3m4 4l-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </a>
  )
}

function Pill({ children }) {
  return (
    <li className="flex items-center gap-2.5">
      <span className="text-amber">▹</span>
      <span>{children}</span>
    </li>
  )
}

/* Icons (inline SVGs — no external deps) */
function CopyIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
      <rect x="5" y="5" width="9" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="M11 5V3.5A1.5 1.5 0 0 0 9.5 2h-6A1.5 1.5 0 0 0 2 3.5v6A1.5 1.5 0 0 0 3.5 11H5" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}
function CheckIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
      <path d="M3 8.5l3.5 3.5L13 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
function GithubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
      <path d="M8 0a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38v-1.34c-2.22.48-2.69-1.07-2.69-1.07-.36-.93-.89-1.18-.89-1.18-.73-.5.05-.49.05-.49.81.06 1.23.83 1.23.83.72 1.23 1.88.87 2.34.67.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.96 0-.87.31-1.59.83-2.15-.08-.2-.36-1.02.08-2.13 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.03 2.2-.82 2.2-.82.44 1.11.16 1.93.08 2.13.52.56.83 1.28.83 2.15 0 3.08-1.86 3.76-3.64 3.96.29.25.55.74.55 1.49v2.21c0 .21.15.46.55.38A8 8 0 0 0 8 0z"/>
    </svg>
  )
}
function LinkedInIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
      <path d="M14.4 0H1.6A1.6 1.6 0 0 0 0 1.6v12.8A1.6 1.6 0 0 0 1.6 16h12.8a1.6 1.6 0 0 0 1.6-1.6V1.6A1.6 1.6 0 0 0 14.4 0zM5 13H2.7V6H5v7zM3.85 5a1.32 1.32 0 1 1 0-2.64 1.32 1.32 0 0 1 0 2.64zM13.4 13H11.1V9.5c0-.84-.02-1.93-1.18-1.93-1.18 0-1.36.92-1.36 1.87V13H6.27V6h2.2v.96h.03c.31-.58 1.06-1.19 2.18-1.19 2.33 0 2.76 1.53 2.76 3.53V13z"/>
    </svg>
  )
}
function DocIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M3.5 2h6L13 5.5V14a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V2.5a.5.5 0 0 1 .5-.5z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
      <path d="M9 2v3.5h4M5.5 9h5M5.5 11.5h5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  )
}
