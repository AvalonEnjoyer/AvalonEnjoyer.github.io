# Validation record

Initial local validation completed on 2026-12-29 with standard Node.js 22.16.0, before publishing. Current deployment results are available in the repository’s GitHub Actions history.

## Build and automated checks

| Check                              | Result                                                                                                  |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------- |
| ESLint with zero warnings          | Pass                                                                                                    |
| Strict TypeScript (`tsc --noEmit`) | Pass                                                                                                    |
| Production build                   | Pass                                                                                                    |
| Node test suite                    | 5 passed, 0 failed                                                                                      |
| Generated static entry points      | Home + 6 case studies                                                                                   |
| Postbuild artifact verification    | Pass: descriptions, Open Graph descriptions, canonical links, Person JSON-LD and local asset references |
| Optional configured files          | Build checks case-study files, card images and any configured resume                                    |
| npm install audit                  | 0 reported vulnerabilities at installation time                                                         |

Configuration tests cover repository websites, user websites, custom-domain overrides and invalid base paths. Content checks cover unique project slugs, ten sections per case study and HTTPS project links. Both root-path and `/portfolio/` production builds were exercised during implementation. The final artifact uses `/portfolio/`.

Static HTTP checks against Python's basic file server returned 200 for the homepage, every case-study path, referenced entry assets, sitemap, robots.txt, favicon and generated 404 page. This confirms the case studies exist as files rather than depending on SPA fallback routing.

## Browser checks

Used the in-app Chromium browser against the development app and optimized production build.

- Inspected desktop (1280 × 720), mobile (390 × 844), narrow mobile (320 × 740) and tablet (768 × 1024) layouts.
- Measured document width at 320, 390 and 768 CSS pixels; no horizontal overflow.
- Project category filtering: Systems produced one project; Deep learning produced two.
- Theme switch: dark → light, reload, persisted light preference, switch back to dark.
- Mobile navigation opened and closed on selecting Home; Escape closed the menu at narrow width.
- All six production case-study routes loaded their Markdown, ten sections and project-specific page titles.
- Case-study refresh retained the correct page.
- Return-to-projects navigation verified after a fix for anchors that resolve before React renders. Final target top position was approximately 100px, below the sticky header.
- The keyboard skip link moved focus to `main`.
- Generated 404 page displayed its recovery link and expected heading.
- No browser console errors observed in tested flows.
- Temporary viewport overrides were reset. Finished production preview left open at `http://127.0.0.1:4174/portfolio/` for this session.

The browser tooling briefly timed out during testing; a fresh production-preview tab completed the remaining checks. No site failure was reproduced from those tool interruptions.

## Contrast and performance

Text token contrast was calculated against its intended background using relative luminance. Dark-theme tested ratios ranged from 6.05:1 to 15.90:1; light-theme tested ratios ranged from 5.28:1 to 13.99:1. Tested combinations included primary text, muted text, secondary labels, accent text and primary button labels. These exceed 4.5:1; this is not a claim of a full WCAG audit.

Final Vite output:

- Initial JavaScript: approximately 247 kB / **77.84 kB gzip**.
- CSS: approximately 22.16 kB / **5.70 kB gzip**.
- Markdown renderer: **51.95 kB gzip**, loaded only on case-study pages.
- Individual case-study content chunks: approximately 1.07–1.46 kB gzip.
- No remote fonts, stock images, analytics or backend calls are required to render the site.

Reduced-motion styles were inspected in source. No Lighthouse score, Core Web Vitals measurement, screen-reader audit, cross-browser certification or mobile-device hardware test is claimed.

## Remaining limitations

- CI derives the base path and canonical URL from the repository/Pages configuration.
- Private resume and email remain absent; their controls are hidden.
- Case-study content is client rendered. Metadata is emitted as static HTML, but crawlers without JavaScript will not see the full body.
- No Open Graph preview image is included.
- Public repository links were established from GitHub's API and inspected source; live demo inference and third-party uptime are not guaranteed.
- Content uncertainties and evidence boundaries are documented in `content-notes.md`.
