import { BookOpen, CheckCircle2, Loader, type LucideIcon } from 'lucide-react'
import { certifications } from '../data/certifications'
import type { CertificationStatus } from '../data/certifications'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

const statusStyles: Record<
  CertificationStatus,
  { label: string; className: string; Icon: LucideIcon }
> = {
  Completed: {
    label: 'Completed',
    className: 'border-emerald-400/40 bg-emerald-400/10 text-emerald-400',
    Icon: CheckCircle2,
  },
  'In Progress': {
    label: 'In Progress',
    className: 'border-accent/40 bg-accent/10 text-accent',
    Icon: Loader,
  },
  Learning: {
    label: 'Learning',
    className: 'border-line bg-surface text-text-dim',
    Icon: BookOpen,
  },
}

export function Certifications() {
  return (
    <section id="certifications" className="section-shell">
      <Reveal>
        <SectionHeading
          eyebrow="certifications"
          title={certifications.title}
          description={certifications.intro}
        />
      </Reveal>

      <div className="mx-auto mt-12 grid max-w-4xl gap-4">
        {certifications.items.map((item, index) => {
          const status = statusStyles[item.status]
          return (
            <Reveal key={item.id} delay={index * 60}>
              <div className="glass-card flex flex-col gap-4 rounded-xl p-5 transition hover:border-primary/40 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                <div className="flex items-start gap-4">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-line bg-surface">
                    <status.Icon className="size-5" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold text-text">{item.name}</h3>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 font-mono text-[11px] ${status.className}`}
                      >
                        <status.Icon className="size-3" />
                        {status.label}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-muted">
                      {item.issuer} {item.endYear ? `· ${item.startYear} to ${item.endYear}` : `· since ${item.startYear}`}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}