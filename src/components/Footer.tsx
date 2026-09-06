import { site } from '../data/site'
import { SocialIcon } from './ui/SocialIcon'

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface/40">
      <div className="container-shell py-10">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="text-center sm:text-left">
            <p className="font-mono text-sm font-semibold text-text">
              <span className="text-primary">&gt;_</span> {site.name}
            </p>
            <p className="mt-1 text-xs text-muted">{site.role}</p>
          </div>

          <ul className="flex items-center gap-3">
            {site.socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  aria-label={social.label}
                  title={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex size-10 items-center justify-center rounded-lg border border-line text-muted transition hover:border-primary/50 hover:text-primary"
                >
                  <SocialIcon label={social.label} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-line-soft pt-6 text-center sm:flex-row">
          <p className="text-xs text-muted">
            © 2026 {site.name}. All rights reserved.
          </p>
          <p className="font-mono text-[11px] text-muted/60">
            made with care in Marrakech, Morocco
          </p>
        </div>
      </div>
    </footer>
  )
}