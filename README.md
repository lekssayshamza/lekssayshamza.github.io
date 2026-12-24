# Hamza Lekssays · portfolio

An English-language, statically exported cybersecurity engineering portfolio. The graphical pages, searchable command palette and simulated portfolio shell share a typed public content source. The white editorial interface pairs serif display type with locally bundled Geist and JetBrains Mono. The immersive shell uses an independent dark palette.

## Local development

Use Node.js 22. Install with `npm ci`, then run `npm run dev`. Open http://localhost:3000.

| Command                                       | Purpose                                                     |
| --------------------------------------------- | ----------------------------------------------------------- |
| `npm run content`                             | Regenerate article routes and the searchable article index  |
| `npm run lint`                                | Run ESLint                                                  |
| `npm run typecheck`                           | Generate route types and check strict TypeScript            |
| `npm run build`                               | Compile published MDX and export production files to `out/` |
| `python3 -m http.server 8000 --directory out` | Preview a root-site production build                        |

The application uses Next.js App Router, React, TypeScript, Tailwind CSS, Motion, Lucide and cmdk. A build-time MDX pipeline uses Shiki, remark-gfm and KaTeX. Mermaid runs inside a sandboxed frame when an article includes a diagram.

## Editing the portfolio

Edit **src/content/portfolio.ts** for profile details, contact links, optional internship availability, education, experience, projects, achievements and courses. Remove the availability value to hide the internship statement.

- Update project descriptions, technology arrays, status and links in `projects`. Set `featured` to select the homepage collection. Add future approved projects using the same Project type. Use a stable, unique `art` identifier for the project anchor.
- Put real screenshots in `public/images/projects/` and set the optional `screenshot` to a root-relative path. Projects use typography by default.
- Edit `achievements` for the self-reported rank and historical room/lab counts. Course entries accept optional verification URLs and local image paths.
- Add a real PDF to `public/documents/` and set `profile.resume` to its root-relative public path. Optional `email` and `tryhackme` fields enable additional contact links.
- Customize theme tokens and responsive layouts in `src/app/editorial.css`. The light theme loads first, with a small pre-paint script applying any saved preference.
- Extend `src/components/Terminal.tsx` by adding an allowlisted command and its handler. Public content commands also serve as virtual directories containing an overview.txt file. Keep outputs derived from portfolio data.

## Publishing a writeup

Place trusted, reviewed MDX in `src/content/writeups/<lowercase-slug>.mdx`. The filename becomes its URL. Only documents with `published: true` enter the site. Required front matter fields are `title`, `description`, `category`, a quoted ISO `date` (YYYY-MM-DD), and a string array named `tags`. Supply the actual publication date.

Use level-two and level-three headings for the table of contents. Fenced language blocks get highlighting and copy controls. Mermaid fences use the language `mermaid`. Tables, blockquotes, inline/display math, `<Callout>…</Callout>` and `<Figure src="/images/writeups/…" alt="…" caption="…" />` are supported. Put images under public. Author meaningful alternative text and include a textual explanation of diagrams.

Run `npm run content` after editing MDX during a development session. Development startup and production builds run it automatically. The compiler writes concrete App Router article pages and shared metadata, allowing an entirely empty collection. Search, categories, reading time, RSS and article navigation update from that metadata. The existing TryHackMe repository is linked from the empty index. Publication remains an explicit editorial decision.

## GitHub Pages

After reviewing the repository, enable **Settings → Pages → Build and deployment → Source → GitHub Actions**. Pushing to the repository's default branch runs validation, builds the export and deploys it. The workflow also accepts a manual run on that branch. GitHub supplies both the Pages base path and public URL through configure-pages.

To build manually for a project site, set `NEXT_PUBLIC_BASE_PATH` to the slash-prefixed repository path with no trailing slash. Set `NEXT_PUBLIC_SITE_URL` to the complete public HTTPS URL including that path. For a root site leave the base path empty. Serve the export beneath the configured path. Absolute canonical URLs, social previews, sitemap entries and RSS URLs use the configured public URL. The workflow needs no custom domain or stored deployment secret.

## Content awaiting owner input

A résumé PDF, professional email, TryHackMe profile, selected local articles, genuine project screenshots and any credential verification materials can be added when available. SecForge uses its supplied project link. Its separate repository and demo details can be updated when confirmed.
