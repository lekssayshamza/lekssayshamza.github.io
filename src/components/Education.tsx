import { GraduationCap, MapPin } from 'lucide-react'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

export function Education() {
  return (
    <section id="education" className="section-shell section-tint">
      <Reveal>
        <SectionHeading eyebrow="education" title="Education" />
      </Reveal>

      <Reveal delay={100}>
        <div className="mx-auto mt-12 max-w-3xl">
          <div className="glass-card relative overflow-hidden rounded-xl p-7 sm:p-9">
            <div className="absolute right-0 top-0 h-full w-px bg-gradient-to-b from-primary/50 via-line to-transparent" />

            <div className="flex items-start gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-lg border border-primary/30 bg-primary/10">
                <GraduationCap className="size-6 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-text sm:text-xl">
                  Cadi Ayyad University, Faculty of Sciences and Techniques
                </h3>
                <p className="mt-1 text-sm font-medium text-primary">
                  Engineering: IT Security / Cybersecurity
                </p>
                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
                  <span className="inline-flex items-center gap-2">
                    <span className="status-dot" />
                    3rd Year Engineering Student
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <MapPin className="size-4 text-primary" />
                    Marrakech, Morocco
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}