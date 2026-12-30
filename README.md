# Aakash Pathak — Engineering Portfolio

A static portfolio built with React, TypeScript, Vite, Tailwind CSS and Lucide React. Includes six data-driven projects, Markdown case studies, category filtering, a responsive navigation menu and persistent dark/light themes. No backend, analytics, cookies or paid service is required.

## Run locally

Install Node.js **22.12 or newer**, including npm. From this directory:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite (normally http://127.0.0.1:5173). Commands:

```sh
npm run lint       # ESLint, including React hooks checks
npm run typecheck  # strict TypeScript
npm test           # deployment-path and content-integrity checks
npm run build      # TypeScript, optimized bundle, static case pages, SEO files
npm run preview    # preview dist locally
npm run check      # lint + production build
npm run format     # format maintained source and documentation
```

## Project structure

```text
.github/workflows/deploy.yml   CI checks and Pages deployment
public/                       Public-safe files copied to dist
src/
  components/layout/          Header, footer
  components/sections/        Filterable projects section
  components/ui/              Cards, diagrams, Markdown, links, headings
  content/projects/           Markdown case studies
  data/                       Profile, projects, experience, skills
  hooks/                      Theme persistence
  pages/                      Home and reusable case-study page
  styles/                     Tailwind entry and design tokens
  types/                      Project content contract
scripts/                      Static page generation and tests
docs/                         Content evidence, template, validation notes
```

## Content maintenance

- `src/data/profile.json` (typed through `profile.ts`): introduction, about text, education, contact links and learning interests. `email` and `resume` are intentionally null.
- `src/data/projects.json`: source of truth for project ordering, names, summaries, category, status, stack, links and diagram choice. `projects.ts` exposes the catalogue to components.
- `src/data/experience.ts`: chronological experience entries. Add further entries in the desired order.
- `src/data/skills.ts`: grouped tools with context rather than proficiency percentages.
- `src/content/projects/<slug>.md`: detailed project notes; each case study uses ten consistent headings.
- `src/styles/index.css`: theme tokens, layout, responsive breakpoints and reduced-motion behaviour.

To add a project:

1. Add a unique lowercase, hyphenated `slug` to `projects.json`. Keep the required fields consistent with `src/types/content.ts`.
2. Copy `docs/case-study-template.md` into `src/content/projects/<slug>.md` and replace its instructions with evidence-backed content. Do not publish the template itself.
3. Set `repository` and `demo` only when the URLs are real. Remove absent optional fields; no disabled or broken link is rendered.
4. Choose an existing `diagram` (`vision`, `transformer`, `cache`, `backend`, `spikes`, `audio`), or supply `image: { "src": "projects/example.webp", "alt": "Descriptive text" }` and add that file under `public/`. A missing/failed card image falls back to a diagram. The build rejects a configured image that does not exist.
5. Run `npm test && npm run check`. The build creates `/projects/<slug>/index.html` automatically and includes it in the sitemap.

Edit, remove or reorder projects by changing the JSON array. Adding a new category also requires updating the category union in `src/types/content.ts`.

Markdown supports headings, lists, fenced code, GFM tables and images. Architecture diagrams can use fenced text or local accessible SVG images. Raw HTML and scripts are not enabled; Mermaid execution is deliberately not included. Local image paths beginning with `/` are resolved against the deployment base. Use local optimized images with meaningful alt text. No remote stock images or font services are required.

### Resume and email

Resume download is disabled by default. To enable it, review a public-safe PDF, put it in `public/documents/`, and set `profile.resume` to `documents/filename.pdf`. Verify that file before building. Set `profile.email` only to an address approved for publication. Null values hide the controls entirely.

## GitHub Pages deployment

Repository: [AvalonEnjoyer/AvalonEnjoyer.github.io](https://github.com/AvalonEnjoyer/AvalonEnjoyer.github.io)

Site: [avalonenjoyer.github.io](https://avalonenjoyer.github.io/)

The dedicated repository uses `main` and GitHub Actions as its Pages publishing source. Pushes to `main` run lint, TypeScript, tests and the production build before deploying. Pull requests run validation without deploying. The workflow uploads only `dist/`.

To set up a fork or another repository:

1. Include `.github/` and `package-lock.json` at the repository root.
2. Use `main`, or adjust the workflow branch names.
3. In **Settings → Pages → Build and deployment**, select **GitHub Actions**.
4. Push to `main` or manually run the workflow. Configure environment protections if deployment approval is desired.

The workflow follows [GitHub's custom Pages workflow guidance](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages). It requests Pages write and OIDC permissions only in the deploy job.

### Base paths and destinations

The active deployment is `AvalonEnjoyer/AvalonEnjoyer.github.io`, served at `/`. The configuration also supports other repository names and user sites.

- `AvalonEnjoyer/AvalonEnjoyer.github.io`: deploy at `/`.
- `AvalonEnjoyer/portfolio`: deploy at `/portfolio/`.
- Any other project repository: derive `/<repository>/` from `GITHUB_REPOSITORY`.
- CI uses Pages metadata to set the canonical `SITE_URL` and base path. Custom domain setups can explicitly set `VITE_BASE_PATH=/` and `SITE_URL=https://your-domain/` when building outside the supplied workflow.

To reproduce a project-site build:

```sh
GITHUB_REPOSITORY=AvalonEnjoyer/portfolio npm run build
GITHUB_REPOSITORY=AvalonEnjoyer/portfolio npm run preview
# Open http://127.0.0.1:4173/portfolio/
```

To reproduce a user-site build:

```sh
GITHUB_REPOSITORY=AvalonEnjoyer/AvalonEnjoyer.github.io npm run build
GITHUB_REPOSITORY=AvalonEnjoyer/AvalonEnjoyer.github.io npm run preview
```

For a custom domain:

```sh
VITE_BASE_PATH=/ SITE_URL=https://your-domain.example/ npm run build
```

Environment values must be exported or prefixed on the build command. `.env.example` is documentation; the static generator reads process environment variables. Local builds with no deployment configuration use `/` for assets and `https://AvalonEnjoyer.github.io/` for canonical metadata. Do not publish that build to a different URL. CI replaces the URL with actual Pages metadata.

### Routing and SEO

Project links are ordinary paths with trailing slashes. The postbuild script emits a real HTML entry at each case-study URL. This avoids SPA rewrite assumptions and supports refresh/direct access on GitHub Pages. The small React app selects the page from the path. Markdown and the case-study renderer load on demand; shared assets remain cached across page navigations.

Each static entry includes its own title, description, Open Graph text, canonical URL and Person JSON-LD. The build emits `sitemap.xml`, `robots.txt`, a custom `404.html` and `.nojekyll`. A local SVG favicon is included. Open Graph images are intentionally absent until an approved preview asset is supplied. The content body is client rendered; full HTML prerendering could improve discoverability for crawlers that do not execute JavaScript.

## Design and accessibility decisions

- Near-black and warm off-white with a single sage accent; a persistent optional light theme.
- Local system fonts: no font fetches, tracking or font-loading layout shifts.
- Original, lightweight SVG diagrams provide context without photographs or artificial metrics.
- Native links/buttons, semantic landmarks, a skip link, visible focus indicators and a keyboard-operable mobile menu with Escape handling.
- Filters announce result counts and use `aria-pressed`; navigation uses real anchors.
- Theme storage failure is handled gracefully; initial theme is applied before render.
- Reduced-motion preference disables smooth scrolling and transitions.
- Bounded diagram/image regions reduce layout shifts. Tables and code blocks scroll independently on mobile.
- Tailwind v4 is available for utilities; shared CSS component rules keep the visual system consistent.

## Accuracy and limitations

See `docs/content-notes.md` for public source references and evidence boundaries. Resume, email and a neuromorphic repository are intentionally absent. FoodVision’s reported ~85% accuracy is withheld until reproducible evidence is attached. The backend’s cloud configuration does not establish a live service. The cache case study flags source-observed correctness concerns. No professional proficiency, research novelty, energy savings, throughput or production-scale claim has been invented.

Local research snapshots and internal review notes are excluded from Git. GitHub Pages serves only the uploaded `dist/` artifact.

Validation details are recorded in `docs/validation.md`. Automated checks do not replace a final content review or assistive-technology audit.
