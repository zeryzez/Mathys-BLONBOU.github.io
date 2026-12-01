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

Mathys Blonbou's personal portfolio: show who he is, what he has built, and what he can do. Success means a reader who opened the link from his email comes away convinced enough to reply, open the CV, or look at his GitHub.

It serves three kinds of opportunity at once: work-study (alternance), internships and freelance development. None of them is the headline: the site does **not** need a prominent "looking for an alternance/internship" status. It is a calling card, not a job ad.

## Positioning

A developer and engineering student (BUT Informatique IUT Nancy-Charlemagne, now Efrei Paris engineering cycle) who ships real software in production contexts: Rust in EV charging infrastructure (OCPP proxy at Technocity), Oracle SQL data automation in a social-housing ERP (SIKOA). Came to computing through video games. Self-taught streak (LeetCode, picking up Rust on real projects). Available for general freelance development work, not only showcase websites.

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
- Contact: blonboumathys.contact@gmail.com, GitHub zeryzez, LinkedIn, LeetCode, CV at `/cv.pdf`.

## Evidence on Hand

- `public/cv.pdf`.
- Experience, education, stack, languages and interests in `data/profile.ts`.
- Project texts in `data/projects.ts`.
- **No images, screenshots or videos** exist for any project (`public/` holds only the CV). Do not fabricate screenshots, metrics, clients, testimonials or results. Diagrams of the OCPP principle are allowed.

## Product Principles

1. Credibility over volume: one well-explained project beats five thin ones.
2. Both readers in one pass: a fast, plain-language layer for non-technical readers, with technical depth one click away.
3. Contact and CV always within reach, on every screen size, without turning the site into a job ad.
4. Only true, showable things: confidential work is described by principle, never invented detail.

## Accessibility & Inclusion

Keep the existing baseline: skip link, visible focus, `prefers-reduced-motion` respected, live region on copy feedback, both light and dark themes with readable contrast.
