# Audit addendum for the studio.sammii.dev expansion prompt

Paste this above the main prompt. It was checked against the repo and the live site on 9 Dec 2026.

## Where to work
- Repo: `~/development/studio-sammii-dev` (Next 16, React 19.1, Tailwind 4, lucide-react, Stripe).
- Live site = `origin/main` (08ec44b). Local `main` is 3 commits behind it, and the main checkout has 10 uncommitted files (contact route, ContactForm, Hero, the cards, globals.css, ThemeToggle). Do not touch that checkout.
- Work in the worktree `~/development-worktrees/studio-commercial`, branch `studio/commercial-expansion`, cut from `origin/main`. Local branch only. Do not push or deploy.

## What exists and must survive
- Routes (all 200 live): `/`, `/services`, `/websites`, `/work`, `/work/[slug]`, `/about`, `/contact`, `/privacy`, `/saas`, `/app-review-rescue`, `/app-review-rescue/decoder`; `/templates` is behind `NEXT_PUBLIC_ENABLE_TEMPLATES_STORE`. API: `/api/contact`, `/api/checkout`, `/api/webhook`, `/api/templates/*`, `/api/github/repos`.
- Website packages: `src/lib/website-packages.ts`, rendered at `/websites` with anchors `#one-page-refresh`, `#booking-and-shop-fix`, `#small-site-rebuild`. Prices: £350 to £550, £600 to £900, £1,200 to £1,800. Terms: 50% up front, 50% on delivery, charities 20% off, all prices are proposals excluding VAT. Keep every word of price and scope.
- Other priced offers in `src/lib/content.ts`: contract day rate £550 to £700, UX and accessibility audits £300 to £600, App Review Rescue (Decoder free, Indie Ship Kit £49 to £79 not on sale, rescue from £300). Do not change or drop prices without a yes.
- Outreach destinations in use (from `review/outreach/*.md`): `studio.sammii.dev` and `studio.sammii.dev/app-review-rescue/decoder`, plus the package anchors above.
- Reusable work: case studies in `src/lib/case-studies.ts` (Prism, Lunary, iPrep, Strata, PostReady, Content and ops fleet, Crystal Index, Ceres Rising); web products in `src/lib/web-products.ts` (Saer, Lunary, design.sammii, Prism, Gamut, Type Lab, Orbit) with images in `public/images/web` and `public/images/apps`.
- Look: sammii.dev pastel light, Prism, Lucide icons, scroll motion (commit 166231b).

## Facts that conflict with the new positioning
- The homepage, meta title and availability line say "Senior design and product engineer, available for contract" and "Open to permanent". The prompt wants a founder-led studio. Rewrite these; ask before removing the day rate.
- `/services` is contract-first. It needs the seven-service structure, with contract kept as one option.

## Gaps found
- Enquiry delivery: `/api/contact` sends one Pushover push and ignores the response. It returns success even if Pushover fails or the env vars are missing. No email, no stored copy. Honeypot exists. Needs a real delivery check, a fallback, and a clear failure message.
- The budget field only offers "Under £1,000", "£1,000 to £3,000", "£3,000+", which suits packages and not bespoke or agency work. `?topic=` already exists and can drive separate journeys. The £500 deposit via `/api/checkout` is for fixed-scope projects only.
- No analytics, no sitemap, no robots, no JSON-LD, no per-page social images. The privacy page says "may use privacy-focused analytics". There is no existing analytics to reuse, so choosing one is a decision for Sammii (a new dependency).

## House rules to keep passing
- `yarn lint` runs `scripts/lint-copy.mjs`: no em or en dashes, and Lucide components instead of typed arrows or ticks. It skips the two files with pending work in the main checkout.
- UK English, sentence case, no em dashes, no invented clients, testimonials, logos or team.
- Do not touch Moth. Production build on Node 24. No push, no deploy, no outreach sent.
