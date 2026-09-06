import { ArrowRight, Download } from 'lucide-react'
import { site } from '../data/site'
import { Reveal } from './ui/Reveal'
import { TerminalCard } from './ui/TerminalCard'

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16"
    >
      <div className="grid-bg absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent)]" />
      <div className="absolute -top-32 right-[-10%] -z-10 size-[480px] rounded-full bg-primary/10 blur-[120px]" />
      <div className="absolute bottom-[-20%] left-[-10%] -z-10 size-[440px] rounded-full bg-accent/10 blur-[120px]" />

      <div className="container-shell grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <Reveal>
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/70 px-3.5 py-1.5">
              <span className="status-dot" />
              <span className="font-mono text-xs text-text-dim">
                Available for internships &amp; security opportunities
              </span>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-text sm:text-5xl lg:text-6xl">
              Hi, I&apos;m{' '}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Hamza Lekssays.
              </span>
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p className="mt-4 font-mono text-sm text-primary sm:text-base">
              {site.subtitle}
            </p>
          </Reveal>

          <Reveal delay={300}>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              {site.tagline}
            </p>
          </Reveal>

          <Reveal delay={400}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#projects" className="btn-primary">
                View My Work
                <ArrowRight className="size-4" />
              </a>
              <a href={site.cvUrl} download className="btn-ghost">
                <Download className="size-4" />
                Download CV
              </a>
            </div>
          </Reveal>

          <Reveal delay={500}>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              {site.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-sm text-muted transition hover:text-primary"
                >
                  <span className="font-mono text-primary/60 group-hover:text-primary">
                    [ ]
                  </span>
                  {social.label}
                </a>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={200} className="hidden lg:block">
          <TerminalCard />
        </Reveal>
      </div>

      <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 sm:block">
<p className="font-mono text-[11px] tracking-[0.3em] text-muted/50">
        scroll to explore
      </p>
      </div>
    </section>
  )
}