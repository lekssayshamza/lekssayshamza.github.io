import { GraduationCap, MapPin, ShieldCheck, TerminalSquare } from 'lucide-react'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'

const stats = [
  {
    icon: GraduationCap,
    value: 'Year 3',
    label: 'of the engineering degree',
  },
  {
    icon: ShieldCheck,
    value: 'Offensive Security',
    label: 'current focus',
  },
  {
    icon: TerminalSquare,
    value: 'Hands-on',
    label: 'labs over lectures',
  },
  {
    icon: MapPin,
    value: 'Marrakech, MA',
    label: "where I'm based",
  },
]

export function About() {
  return (
    <section id="about" className="section-shell">
      <Reveal>
        <SectionHeading
          eyebrow="about"
          title="About Me"
          description="A quick look at who I am and how I learn."
        />
      </Reveal>

      <div className="mx-auto mt-12 grid max-w-4xl gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-start">
        <Reveal delay={100}>
          <div className="space-y-4 text-pretty leading-relaxed text-muted">
            <p>
              I&apos;m a 3rd-year engineering student specializing in{' '}
              <span className="text-text">IT security / cybersecurity</span> at
              Cadi Ayyad University, Faculty of Sciences and Techniques (FST
              Marrakech), Morocco.
            </p>
            <p>
              I learn best by doing. Instead of just reading about attacks or
              industrial protocols, I set up the environment and try things
              myself.
            </p>
            <p>
              Right now I spend most of my time on{' '}
              <span className="text-text">
                offensive security and web security
              </span>
              , with a solid base in networking, Linux, and cloud. My internship
              also pulled me into{' '}
              <span className="text-text">OT/ICS security</span>, where I built
              and tested a cyber range.
            </p>
            <p>
              I write up what I learn, which turned into a growing collection of
              TryHackMe walkthroughs and lab notes.
            </p>
          </div>

          <div className="mt-6 rounded-xl border border-line bg-surface/50 p-4 font-mono text-sm">
            <p className="text-muted">
              <span className="text-primary">$</span>{' '}
              <span className="text-text">echo</span> {`"$CURRENT_STATUS"`}
            </p>
            <p className="mt-1 text-emerald-400">
              &gt; still in school, still learning every day
            </p>
          </div>
        </Reveal>

        <Reveal delay={200}>
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="glass-card group rounded-xl p-5 transition hover:border-primary/40"
              >
                <stat.icon className="size-5 text-primary" />
                <p className="mt-3 font-mono text-lg font-semibold text-text">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-muted">{stat.label}</p>
              </div>
            ))}

            <div className="col-span-2 rounded-xl border border-dashed border-line bg-surface/30 p-5">
              <p className="mono-label flex items-center gap-2">
                <span className="status-dot" />
                currently
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Focusing on web security and offensive security this year, while
                keeping my foundations in networking, Linux, and cloud sharp.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}