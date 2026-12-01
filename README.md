# Abhinav Panchagnula’s portfolio

A space-themed Next.js App Router portfolio with TypeScript, Tailwind CSS, a black starfield, a pointer-responsive astronaut, GSAP ScrollTrigger, Motion interactions, and interactive project case studies.

## Run locally

Requires Node.js 22 or newer.

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

## Production and verification

```sh
npm run lint
npm run typecheck
npm run build
npx playwright install chromium
npm run test:e2e
npm start
```

The production build exports to `out/`. The start script serves this export locally. Browser tests cover all six requested widths, case-study navigation, mobile navigation, automatic star motion, clipboard feedback, résumé access, and WCAG checks. Screenshots are saved under `test-results/`.

## Customize

- Edit `data/portfolio.ts` for biography, links and awards. Edit `data/skills.ts` for Technical Expertise cards.
- Edit `data/projects.ts` for case-study content, source links, stacks and illustrative workflow data.
- Replace `public/resume/Abhinav-Panchagnula-Resume.pdf` when updating the résumé. The included copy has the mobile-phone line redacted from the supplied PDF.
- Set `profile.linkedin` to a verified URL to display LinkedIn.
- Set `SITE_URL` to the final public origin before building. Vercel project URL variables are also supported.
- Adjust theme and responsive styling in `app/globals.css`.
- The hero character lives in `components/OrbitalHero.tsx`. Its helmet and face follow the pointer on desktop. Update its orbit details there when your interests change.
- The fixed starfield lives in `components/Starfield.tsx`. The stars drift continuously and slow down when reduced motion is enabled.
- Space typography and section styling live in `app/space-theme.css`, with self-hosted Barlow, Barlow Condensed and Space Mono fonts.

## Deploy to Vercel

Import this directory as a Next.js project. Use `npm run build` and the `out` output directory. Add `SITE_URL` containing your production origin, then deploy. No database, API key or paid backend is required.

The website includes an owner-private Sites preview. Its identity is stored in `.openai/hosting.json`. Vercel can deploy the same static output.

## Content provenance

Awards and skills follow the supplied résumé. Project content was reviewed against SpaceIntel, Pause-Pay, LexVaultAI, both BVRIT Hub repositories and the webOS launcher. PausePay is attributed to the TechSurge team, with Abhinav’s dashboard and mobile-simulation contributions identified through commit history. The PausePay README documents 39 backend tests. That project’s backend test suite was inspected as source and was not executed as part of this portfolio build.

All project demonstrations use clearly labeled illustrative data. The interfaces show conceptual workflows. They make no requests to the underlying research or payment applications.

Motion respects the system’s reduced-motion preference. Under reduced motion, background stars drift slowly and shooting stars are disabled. The character uses a centered face on touch screens and under reduced motion. Native scrolling, browser focus behavior and semantic HTML remain available. The About section uses typography. A real portrait can be added when supplied.
