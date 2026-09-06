import { useEffect, useState } from 'react'
import { Download, Menu, X } from 'lucide-react'
import { site } from '../data/site'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Write-ups', href: '#writeups' },
  { label: 'Contact', href: '#contact' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter((el): el is HTMLElement => el !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`)
        })
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const handleLinkClick = () => setOpen(false)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-line bg-bg/85 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav className="container-shell flex h-16 items-center justify-between gap-4">
        <a
          href="#home"
          onClick={handleLinkClick}
          className="flex items-center gap-2.5 font-mono text-sm font-semibold tracking-tight text-text"
        >
          <span className="flex size-7 items-center justify-center rounded border border-primary/40 bg-primary/10 text-primary">
            &gt;_
          </span>
          <span className="hidden sm:inline">{site.name}</span>
          <span className="sm:hidden">HL</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`relative rounded-md px-3 py-2 text-sm transition ${
                  active === link.href
                    ? 'text-primary'
                    : 'text-muted hover:text-text'
                }`}
              >
                {link.label}
                {active === link.href && (
                  <span className="absolute inset-x-3 -bottom-px h-px bg-primary/70" />
                )}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a href={site.cvUrl} download className="btn-primary hidden sm:inline-flex">
            <Download className="size-4" />
            Download CV
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="inline-flex size-10 items-center justify-center rounded-md border border-line text-text transition hover:border-primary/50 hover:text-primary lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      <div
        className={`lg:hidden ${
          open
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0'
        } fixed inset-x-0 top-16 bottom-0 z-40 transition-opacity duration-200`}
      >
        <div
          className="absolute inset-0 bg-bg/95 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        />
        <div className="relative flex h-full flex-col overflow-y-auto border-t border-line bg-bg/95 px-6 pb-10 pt-6">
          <ul className="flex flex-col gap-1">
            {navLinks.map((link, index) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={handleLinkClick}
                  className={`flex items-center justify-between rounded-lg px-4 py-3 text-base transition ${
                    active === link.href
                      ? 'bg-primary/10 text-primary'
                      : 'text-text hover:bg-surface'
                  }`}
                >
                  {link.label}
                  <span className="font-mono text-xs text-muted">
                    /{String(index + 1).padStart(2, '0')}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <a href={site.cvUrl} download className="btn-primary mt-8 w-full" onClick={handleLinkClick}>
            <Download className="size-4" />
            Download CV
          </a>
        </div>
      </div>
    </header>
  )
}