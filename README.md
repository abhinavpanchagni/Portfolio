# Abhinav Panchagnula’s portfolio

A responsive Next.js App Router portfolio with TypeScript, Tailwind CSS, original computational artwork, GSAP ScrollTrigger, Motion interactions, and two interactive project case studies.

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

The production build exports to `out/`. The start script serves this export locally. Browser tests cover all six requested widths, case-study navigation, the command palette, mobile navigation, clipboard feedback, academic details, résumé access, and WCAG checks. Screenshots are saved under `test-results/`.

## Customize

- Edit `data/portfolio.ts` for biography, links, skills, awards, education and volunteering.
- Edit `data/projects.ts` for case-study content, source links, stacks and illustrative workflow data.
- Replace `public/resume/Abhinav-Panchagnula-Resume.pdf` when updating the résumé. The included copy has the mobile-phone line redacted from the supplied PDF.
- Set `profile.linkedin` to a verified URL to display LinkedIn.
- Set `SITE_URL` to the final public origin before building. Vercel project URL variables are also supported.
- Adjust theme and responsive styling in `app/globals.css`.
- Original artwork lives in `public/art/`. Rebuild the hero SVG with `node scripts/generate-network.mjs`.

## Deploy to Vercel

Import this directory as a Next.js project. Use `npm run build` and the `out` output directory. Add `SITE_URL` containing your production origin, then deploy. No database, API key or paid backend is required.

The website includes an owner-private Sites preview. Its identity is stored in `.openai/hosting.json`. Vercel can deploy the same static output.

## Content provenance

Education, awards, skills and volunteering follow the supplied résumé. Project features were checked against the public SpaceIntel and Pause-Pay repositories. The PausePay README documents 39 backend tests. That project’s backend test suite was inspected as source and was not executed as part of this portfolio build.

All project demonstrations use clearly labeled illustrative data. The interfaces show conceptual workflows. They make no requests to the underlying research or payment applications.

Motion respects the system’s reduced-motion preference. The hero has a static mobile fallback and a pause control on desktop. Native scrolling, browser focus behavior and semantic HTML remain available.
