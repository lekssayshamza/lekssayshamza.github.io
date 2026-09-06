import { Briefcase, Check } from 'lucide-react'
import { experiences } from '../data/experience'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

export function Experience() {
  return (
    <section id="experience" className="section-shell section-tint">
      <Reveal>
        <SectionHeading
          eyebrow="experience"
          title="Experience"
          description="Where I got to turn theory into real environments."
        />
      </Reveal>

      <div className="mx-auto mt-12 max-w-3xl">
        {experiences.map((experience, index) => (
          <Reveal key={experience.id} delay={index * 100}>
            <div className="relative border-l border-line pl-8">
              <div className="absolute -left-[7px] top-1 flex size-3.5 items-center justify-center rounded-full border border-primary bg-bg">
                <span className="size-1.5 rounded-full bg-primary" />
              </div>

              <div className="glass-card rounded-xl p-7">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <Briefcase className="mt-1 size-5 text-primary" />
                    <div>
                      <h3 className="text-lg font-semibold text-text">
                        {experience.role}
                      </h3>
                      <p className="mt-1 text-sm text-muted">
                        {experience.organization}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col items-start gap-2 sm:items-end">
                    <span className="mono-label">{experience.type}</span>
                    <span className="rounded-md border border-primary/30 bg-primary/10 px-2 py-0.5 font-mono text-xs text-primary">
                      {experience.period}
                    </span>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-muted">
                  {experience.description}
                </p>

                <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                  {experience.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 font-mono text-xs text-text-dim"
                    >
                      <Check className="size-3.5 shrink-0 text-primary/70" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        ))}

        <Reveal delay={200}>
          <p className="mt-8 rounded-xl border border-dashed border-line p-5 text-center font-mono text-xs leading-relaxed text-muted">
            Open to internships and research opportunities in cybersecurity
            and OT/ICS security.
          </p>
        </Reveal>
      </div>
    </section>
  )
}