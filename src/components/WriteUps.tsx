import { ArrowUpRight, BookOpenText } from 'lucide-react'
import { writeupRepoUrl, writeupStats, writeupTopics } from '../data/writeups'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'
import { GithubIcon } from './ui/BrandIcons'

export function WriteUps() {
  const stats = [
    { value: writeupStats.rooms, label: writeupStats.roomsLabel },
    { value: writeupStats.writeups, label: writeupStats.writeupsLabel },
    { value: writeupStats.rank, label: writeupStats.rankLabel },
  ]

  return (
    <section id="writeups" className="section-shell section-tint">
      <Reveal>
        <SectionHeading
          eyebrow="write-ups"
          title="Security Write-ups"
          description="I document what I learn so I can look back and improve. All my walkthroughs and lab notes live in one place."
        />
      </Reveal>

      <Reveal delay={120}>
        <div className="mx-auto mt-12 max-w-3xl rounded-xl border border-line bg-surface/50 p-7 sm:p-8">
          <div className="grid gap-6 text-center sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-mono text-2xl font-semibold text-primary sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-muted">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {writeupTopics.map((topic) => (
              <span key={topic} className="chip">
                {topic}
              </span>
            ))}
          </div>

          <div className="mt-8 border-t border-line-soft pt-6 text-center">
            <a
              href={writeupRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <BookOpenText className="size-4" />
              Browse all my write-ups on GitHub
              <ArrowUpRight className="size-4" />
            </a>
            <p className="mt-4 flex items-center justify-center gap-1.5 font-mono text-xs text-muted">
              <GithubIcon className="size-3.5" />
              {writeupRepoUrl.replace('https://', '')}
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  )
}