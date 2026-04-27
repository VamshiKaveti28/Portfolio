import SectionHeader from './SectionHeader.jsx'
import { profile } from '../data/resumeData.js'

export default function About() {
  return (
    <section id="about" className="pt-2.5 pb-16 md:pb-20">
      <div className="container-x">
        <SectionHeader
          n="01"
          eyebrow="About"
          title="Backend systems are about boring, predictable wins."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: prose */}
          <div className="lg:col-span-7 space-y-5 text-ink-200 text-[17px] leading-[1.75]">
            <p>
              I'm a senior backend engineer. Most of my career has been about taking systems that
              kind of work and making them <span className="text-amber">actually work</span> —
              under load, at scale, at 3am when something breaks.
            </p>
            <p>
              At <span className="text-ink-50">MassMutual</span>, that meant a million policy
              records and a 35% throughput lift after rewiring service comms over SQS. At{' '}
              <span className="text-ink-50">Trailfunds</span>, it was 15–20K daily transactions and
              a 30% latency cut that came from the unglamorous work of JPA query tuning and
              indexing. Now at <span className="text-ink-50">BLK International</span>, I'm building
              a shipment tracking platform — order lifecycle, document verification, compliance,
              payments — across Spring Boot microservices.
            </p>
            <p>
              I default to Java and Spring Boot, reach for Python when the job is data plumbing,
              and live in AWS. I like clean service boundaries, observable systems, and APIs that
              don't surprise you in production.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={profile.links.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="card-hover inline-flex items-center gap-2 px-4 py-2.5 bg-amber text-ink-950 font-mono text-[13px] font-semibold rounded hover:bg-amber/90"
              >
                <span>→</span>
                <span>View Resume</span>
              </a>
              <a
                href={profile.links.resume}
                download
                className="card-hover inline-flex items-center gap-2 px-4 py-2.5 border border-ink-700 text-ink-100 font-mono text-[13px] rounded hover:text-amber"
              >
                <span>↓</span>
                <span>Download PDF</span>
              </a>
            </div>
          </div>

          {/* Right: facts panel — feels like a config file */}
          <aside className="lg:col-span-5">
            <div className="surface p-5 font-mono text-[13px] leading-7">
              <div className="label-mono mb-3">// quick facts</div>

              <FactRow k="role"     v="Senior Backend Engineer" />
              <FactRow k="based"    v="United States" />
              <FactRow k="industry" v="Fintech, Logistics, Insurance" />
              <FactRow k="degree"   v="MS, Information Systems" />
              <FactRow k="loves"    v="distributed systems, debug logs" />
              <FactRow k="reading"  v={<span>"Designing Data-Intensive Apps"</span>} />

              <div className="mt-4 border-t border-dashed border-ink-800 pt-4 space-y-1.5 text-ink-300">
                <Bullet>Production AWS at meaningful scale</Bullet>
                <Bullet>End-to-end ownership: design → deploy → on-call</Bullet>
                <Bullet>Pragmatic on patterns, strict on observability</Bullet>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}

function FactRow({ k, v }) {
  return (
    <div className="flex gap-3">
      <span className="text-amber w-20 shrink-0">{k}</span>
      <span className="text-ink-500">=</span>
      <span className="text-ink-100">{v}</span>
    </div>
  )
}

function Bullet({ children }) {
  return (
    <div className="flex items-start gap-2.5 text-[12.5px]">
      <span className="text-amber mt-1.5 leading-none">▹</span>
      <span>{children}</span>
    </div>
  )
}
