import { ArrowUpRight, Check } from 'lucide-react'
import { projects } from '../data/projects'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

export function Projects() {
  return (
    <section id="projects" className="section-shell">
      <Reveal>
        <SectionHeading
          eyebrow="projects"
          title="Projects & Labs"
          description="A selection of the work I've done so far, from offensive security labs to a bit of web development."
        />
      </Reveal>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {projects.map((project, index) => (
          <Reveal
            key={project.id}
            delay={index * 100}
            className={index === 0 ? 'lg:col-span-2' : ''}
          >
            <article
              className={`glass-card group relative flex h-full flex-col overflow-hidden rounded-xl p-7 transition hover:border-primary/40 ${
                index === 0 ? 'lg:flex-row lg:gap-8' : ''
              }`}
            >
              <div className="absolute right-6 top-6 font-mono text-4xl font-bold text-line transition group-hover:text-primary/20">
                {String(index + 1).padStart(2, '0')}
              </div>

              <div
                className={`relative flex-1 ${
                  index === 0 ? 'lg:flex lg:flex-col lg:justify-center' : ''
                }`}
              >
                {project.statusTag && (
                  <span className="mono-label mb-4 inline-flex items-center gap-2">
                    <span className="status-dot" />
                    {project.statusTag}
                  </span>
                )}

                <h3 className="text-xl font-bold tracking-tight text-text sm:text-2xl">
                  {project.title}
                </h3>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
                  {project.description}
                </p>

                <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-1.5 font-mono text-xs text-text-dim"
                    >
                      <Check className="size-3.5 text-primary/70" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className={`mt-6 ${
                  index === 0 ? 'lg:mt-0 lg:max-w-[300px]' : ''
                }`}
              >
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="chip">
                      {tech}
                    </span>
                  ))}
                </div>

                <a href={project.href} className="btn-ghost mt-6">
                  {project.buttonLabel}
                  <ArrowUpRight className="size-4" />
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}