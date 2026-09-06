import { useState, type FormEvent } from 'react'
import { ArrowUpRight, Mail, Send } from 'lucide-react'
import { site } from '../data/site'
import { Reveal } from './ui/Reveal'
import { SectionHeading } from './ui/SectionHeading'
import { SocialIcon } from './ui/SocialIcon'

type FormState = 'idle' | 'submitting' | 'done'

export function Contact() {
  const [formState, setFormState] = useState<FormState>('idle')
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (formState === 'submitting') return

    setFormState('submitting')

    const subject = encodeURIComponent(`Portfolio contact from ${form.name}`)
    const body = encodeURIComponent(
      `${form.message}\n\nBest regards,\n${form.name}\n${form.email}`,
    )
    const mailtoUrl = `mailto:${site.email}?subject=${subject}&body=${body}`

    const link = document.createElement('a')
    link.href = mailtoUrl
    link.style.display = 'none'
    document.body.appendChild(link)
    link.click()
    link.remove()

    window.setTimeout(() => setFormState('done'), 600)
    window.setTimeout(() => {
      setFormState('idle')
      setForm({ name: '', email: '', message: '' })
    }, 4200)
  }

  const directLinks = [
    {
      label: 'Email',
      href: `mailto:${site.email}`,
      value: site.email,
      external: false,
    },
    ...site.socials.map((social) => ({
      label: social.label,
      href: social.href,
      value: social.href.replace(/^https?:\/\//, ''),
      external: true,
    })),
  ]

  return (
    <section id="contact" className="section-shell section-tint">
      <Reveal>
        <SectionHeading
          eyebrow="contact"
          title="Let's Connect"
          description="I'm always interested in cybersecurity projects, internships, research opportunities, and connecting with people in the security community."
        />
      </Reveal>

      <div className="mx-auto mt-12 grid max-w-5xl gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal delay={100}>
          <div className="flex h-full flex-col gap-4">
            {directLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                className="glass-card group flex items-center justify-between rounded-xl p-5 transition hover:border-primary/40"
              >
                <div className="flex items-center gap-4">
                  <div className="flex size-10 items-center justify-center rounded-lg border border-line bg-surface">
                    {link.label === 'Email' ? (
                      <Mail className="size-4.5 text-primary" />
                    ) : (
                      <SocialIcon label={link.label} className="size-4.5 text-primary" />
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-text">{link.label}</p>
                    <p className="font-mono text-xs text-muted">{link.value}</p>
                  </div>
                </div>
                <ArrowUpRight className="size-4 text-muted transition group-hover:text-primary" />
              </a>
            ))}

            <div className="flex-1 rounded-xl border border-dashed border-line p-5">
              <p className="mono-label flex items-center gap-2">
                <span className="size-2 rounded-full bg-emerald-400" />
                response time
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                I usually reply within a day or two. For the fastest response,
                reach out by email or LinkedIn.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={200}>
          <form
            onSubmit={handleSubmit}
            className="glass-card rounded-xl p-6 sm:p-8"
            aria-label="Contact form"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mono-label mb-2 block"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="w-full rounded-lg border border-line bg-bg px-4 py-2.5 text-sm text-text placeholder:text-muted/50 focus:border-primary/60 focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="mono-label mb-2 block"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-line bg-bg px-4 py-2.5 text-sm text-text placeholder:text-muted/50 focus:border-primary/60 focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="mono-label mb-2 block"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about your project, internship opportunity, or research collaboration..."
                className="w-full resize-y rounded-lg border border-line bg-bg px-4 py-2.5 text-sm text-text placeholder:text-muted/50 focus:border-primary/60 focus:outline-none"
              />
            </div>

            <div className="mt-6">
              <button
                type="submit"
                className="btn-primary w-full sm:w-auto"
                disabled={formState === 'submitting'}
              >
                <Send className="size-4" />
                {formState === 'done' ? 'Opening Email…' : 'Send Message'}
              </button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}