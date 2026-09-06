import { Bug, Cloud, Code2, Factory, Network, Shield, Terminal, type LucideIcon } from 'lucide-react'
import { skillCategories } from '../data/skills'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

const iconMap: Record<string, LucideIcon> = {
  shield: Shield,
  network: Network,
  industrial: Factory,
  terminal: Terminal,
  bug: Bug,
  code: Code2,
  cloud: Cloud,
}

export function Skills() {
  return (
    <section id="skills" className="section-shell section-tint">
      <Reveal>
        <SectionHeading
          eyebrow="skills"
          title="Skills & Tools"
          description="The areas I'm learning and using right now. I'd rather show what I practice hands-on than list titles."
        />
      </Reveal>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((category, index) => {
          const Icon = iconMap[category.icon] ?? Shield
          return (
            <Reveal key={category.id} delay={index * 80}>
              <div className="glass-card group h-full rounded-xl p-6 transition hover:-translate-y-1 hover:border-primary/40">
                <div
                  className={`flex size-11 items-center justify-center rounded-lg border border-line bg-gradient-to-br ${category.accent}`}
                >
                  <Icon className="size-5 text-primary" />
                </div>

                <h3 className="mt-4 text-lg font-semibold text-text">
                  {category.title}
                </h3>

                <div className="mt-4 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span key={skill} className="chip">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          )
        })}
      </div>

      <Reveal>
        <p className="mx-auto mt-10 max-w-2xl text-center font-mono text-xs leading-relaxed text-muted">
          My main focus right now is penetration testing and web application
          security, with Linux and networking as daily foundations.
        </p>
      </Reveal>
    </section>
  )
}