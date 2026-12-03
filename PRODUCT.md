# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences, weighted equally:

- **Non-technical readers** (recruiters, HR, prospective freelance clients): they skim fast and need to know who Mathys is, what he does and can do, and how to reach him or get the CV.
- **Technical readers** (tech leads, developers): they judge depth through projects, technical choices and code.

Most visitors arrive from a link in an email Mathys sent them (outreach for alternance, internships or freelance missions). They already have some context from that email, and the site has to confirm credibility, not introduce a cold stranger.

## Product Purpose

Mathys Blonbou's single showcase: it sells **him** to recruiters (alternance, internships) **and** his IT-solutions activity to clients. There is no separate business site; this is it. Success means a reader who opened the link from his email comes away convinced enough to reply, open the CV, or ask for a quote.

Reading order is fixed by the owner: **who he is first, then his services**. No "looking for an alternance/internship" banner: it is a calling card, not a job ad.

Services actually sold (show only these): showcase websites for local professionals (artisans, shops, independents), custom web applications (internal tools, dashboards, business apps, APIs), automation and data (scripts, data extraction/migration, SQL, integrations between software). He works under his own name; no separate brand.

All existing content stays (experience, education, stack, languages, interests): improvement means choosing emphasis and presenting it well, not cutting.

## Positioning

A developer and engineering student (BUT Informatique IUT Nancy-Charlemagne, now Efrei Paris engineering cycle) who ships real software in production contexts: Rust in EV charging infrastructure (OCPP proxy at Technocity), Oracle SQL data automation in a social-housing ERP (SIKOA). Came to computing through video games. Curious, likes to understand how things work, from hardware (builds his own PCs) to software (learned Rust on a real project). Available for general freelance development work, not only showcase websites. Since 2026 he builds and maintains websites for artisans and independents in Essonne. Career direction: security (confirmed Dec 2026).

## Operating Context

- Link shared in emails; read on desktop and on phones.
- Content lives in `data/profile.ts` and `data/projects.ts`; the README tells the owner to edit content there without touching components. Keep that workflow.
- Static export (Next.js 16, `output: export`), deployed on Netlify (`netlify.toml`, site `https://mathys-blonbou.netlify.app`).
- French-language site.

## Capabilities and Constraints

- **Proxy OCPP (Technocity alternance):** the general principle may be described and diagrammed publicly (charging stations ↔ proxy ↔ supervision, frame interception/injection to share available power). No code, no screenshots, no proprietary detail.
- **Mail Tracker and Rust Converter:** the owner is not proud of them. They should not be showcased; at most a compact pointer to GitHub.
- **Fwitter League:** undocumented (a TODO in data). Not showcased until documented.
- **Freelance offer:** general development; no pricing, packages or client list exist yet.
- Undecided: exact availability dates or rhythm for alternance/internship (deliberately not displayed).

## Brand Commitments

- Name: Mathys Blonbou. Voice: first person, plain, sincere French ("C'est le jeu vidéo qui m'a amené à l'informatique"), no corporate buzzwords.
- Visual stance (owner's standing preference, Dec 2026): simple and efficient in appearance; the added value lives in small details (scroll effects, a refined background, micro-interactions) that make a visitor think "nice". Eccentric themed worlds (workshop, metro map, trading cards, hand-drawn zine) were explicitly rejected. Craft bar: linear.app, rauno.me, emilkowal.ski. He wants less linearity and more scroll motion, and long content (like the OCPP project) folded until clicked. The avatar and the globe were tried and removed (Dec 2026): too much complexity for what they added. Work proceeds section by section from a clean base, each effect added and validated one at a time.
- Contact: blonboumathys.contact@gmail.com, GitHub zeryzez, LinkedIn, CV at `/cv.pdf`. LeetCode was removed from the site at the owner's request (Dec 2026).

## Evidence on Hand

- `public/cv.pdf`.
- His own avatar exists as a 3D model (Mii creator, kept in git history at commit 6d82644), currently not used on the site.
- Experience, education, stack, languages and interests in `data/profile.ts`.
- Project texts in `data/projects.ts`.
- **No images, screenshots or videos** exist for any project (`public/` holds only the CV). Do not fabricate screenshots, metrics, clients, testimonials or results. Diagrams of the OCPP principle are allowed.

## Anti-references

Confirmed by the owner: not corporate (cold agency site, consulting promises), not gadget (animations everywhere that slow or tire), not dev cliché (terminal, scrolling code, neon on black). He wants a memorable experience on arrival, graphically and in UX, with purposeful motion.

## Product Principles

1. Credibility over volume: one well-explained project beats five thin ones.
2. Both readers in one pass: a fast, plain-language layer for non-technical readers, with technical depth one click away.
3. Contact and CV always within reach, on every screen size, without turning the site into a job ad.
4. Only true, showable things: confidential work is described by principle, never invented detail.

## Accessibility & Inclusion

Keep the existing baseline: skip link, visible focus, `prefers-reduced-motion` respected, live region on copy feedback, both light and dark themes with readable contrast.
