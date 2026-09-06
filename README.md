# Hamza Lekssays | Portfolio

Personal portfolio of **Hamza Lekssays**, a 3rd-year engineering student
specializing in IT security / cybersecurity at Cadi Ayyad University
(FST Marrakech, Morocco).

Built with **React + TypeScript + Tailwind CSS v4 + Vite**.

## Commands

```bash
npm install       # install dependencies
npm run dev       # start the dev server
npm run build     # type-check + production build
npm run preview   # preview the production build
npm run lint      # run ESLint
```

> Note: this project uses **Vite 7** on purpose. This machine crashes
> (SIGBUS) when loading the Rust-based native binaries shipped with Vite 8
> (rolldown) and oxlint, so it was downgraded and ESLint was used instead.

## Project structure

```
public/
  cv/Hamza_Lekssays_CV.pdf   # replace with your updated CV
  favicon.svg                # site favicon
src/
  data/                      # all editable content lives here
    site.ts                  # name, socials, email, CV path
    skills.ts                # skill categories
    projects.ts              # project cards
    experience.ts            # internship / project experience
    certifications.ts        # certifications & learning status
    writeups.ts              # security write-ups
  hooks/
    useReveal.ts             # scroll-reveal (IntersectionObserver)
  components/
    Navbar.tsx  Hero.tsx  About.tsx  Skills.tsx  Projects.tsx
    Experience.tsx  Certifications.tsx  Education.tsx  WriteUps.tsx
    Contact.tsx  Footer.tsx  BackToTop.tsx  PageLoader.tsx
    ui/                      # reusable primitives (Reveal, SectionHeading,
                             # TerminalCard, SocialIcon, BrandIcons)
  App.tsx                    # assembles all sections in order
  main.tsx                   # entry point
  index.css                  # Tailwind theme + custom utilities
index.html                   # title, meta tags, fonts
```

## How to edit content

- **Text, socials, email, CV path** → edit `src/data/site.ts`.
- **Skills** → add/remove entries in `src/data/skills.ts`.
- **Projects** → edit `src/data/projects.ts` (append a new object per project).
- **Write-ups** → edit repo link / stats in `src/data/writeups.ts`.
- **Certifications** → edit `src/data/certifications.ts`. Keep status honest
  (`Learning`, `In Progress`, `Completed`).
- **Experience** → edit `src/data/experience.ts`.
- **CV download** → replace `public/cv/Hamza_Lekssays_CV.pdf`.
- **Colors / fonts / animations** → edit the `@theme` block in `src/index.css`.
- **SEO / meta tags** → edit `index.html`.

## Before deploying

1. Project links (`src/data/projects.ts`) for the OpenPLC and OT/ICS projects
   still point to `#contact`; point them to the actual repositories once they
   are public.
2. The contact form is backend-less: it opens the visitor's email client
   pre-filled with a message to `site.email`.
3. To deploy under a sub-path, set `base` in `vite.config.ts`.