# Portfolio — DESIGN.md

Site: zulfiqarali.tech · Owner: Zulfiqar Ali · Stack: plain HTML/CSS/JS, no build step.

## The one job

Turn a visit into **one serious enquiry**. Not five CTAs — one: start a project
conversation (email + short enquiry form, Contra profile as the second door).
Everything on the page either proves the work or walks the visitor to that
one action.

Audience: premium clients in high-tier countries (US/UK/EU business owners and
founders) who pay properly and are not price-sensitive. They have seen a
hundred freelancer portfolios, decide in seconds, and can smell a template.

## Idea sentence

**"On this page, the work index becomes the design — five live products
listed like an agency's index, each one opening into its film, its story and
its live link."**

Competitor-swap test: a template portfolio says "I make websites" over
screenshots. This page *is* an index of working products — a clinic that
books real appointments, an invoicing app with a working demo, an AI agent
that runs in the open, an inn that takes real bookings, a store that takes
real orders — each clickable into the live product. Swap in another
freelancer's name and the sentence collapses, because the structure is the
proof. **Passes.**

## What this site refuses (banned by the research, by name)

- Centred hero with pill badge, two CTAs, "Hi, I'm X 👋"
- Skill-logo grids, three identical service cards, testimonial filler
- Dark-neon "developer portfolio" look; cream + terracotta cluster
- Gradients, glass, glow, stock photography, invented numbers
- A portrait stand-in: no photo of Zulfiqar exists for this yet, so the
  about block runs typographic until he supplies one he's happy with

## Palette

| Role | Hex | Notes |
|---|---|---|
| Paper (ground) | `#FAFAF8` | the page |
| Ink | `#141414` | text, rules, the index |
| Amber (accent) | `#E2A63D` | Relay's signal amber — graphic roles only: active number, progress fill |
| Amber, darkened | `#96690D` | the same amber made legible on paper: link hover, small text roles |
| Hairline | `#E2E0D8` | rules on paper |
| Muted ink | `#5A574F` | secondary text |

Accent discipline: amber appears in at most three roles — the active index
state, the progress rule, and the enquiry button. The five projects bring
their own colours inside their films and stills; the chrome stays quiet so
the work reads as one body of work.

## Type

One grotesque family for everything (restraint is the identity — cf. Adaline
in the research). Chosen by procedure, not by list: the five real project
names were set in three candidate faces at display scale, screenshotted and
inspected before committing (see "Type decision" below).

- Display (project names): `clamp(3rem, 8vw, 7.5rem)`, weight 600,
  tracking −0.02em, line-height 0.98
- Headings: same family, 600, tight tracking
- Body: 16–17px, line-height 1.55, measure ≤ 65ch
- Numbers (index, prices, dates): tabular figures where the face offers them
- No monospace anywhere — there is no data here that needs it

### Type decision

Specimen test run 2026-12-01: the five real project names, a claim line and
the price figures set at display scale in three candidates, screenshotted
and inspected (specimens kept out of the repo; method recorded here).

- **Clash Display** — the most character of the three, but its quirk is a
  poster voice: at text sizes it strains, and its numerals look playful
  where this page needs them precise (prices are real data here).
- **Switzer** — calm and very legible, but the closest of the three to the
  default-grotesque average the research warns against; competent, not
  memorable.
- **Barlow Condensed** — tall, efficient, editorial; the names sit like an
  index, the numerals are crisp and tabular, and small text stays legible.
  Not on any reflex list, and used by none of the five products.

**Committed: the Barlow superfamily.** Barlow Condensed (600) for the
index, headings and all numbers; Barlow (400/500/600 + italic) for body
text. One design DNA, two cuts — the condensed cut carries the index,
the regular cut keeps paragraphs honest. Self-hosted woff2 in
`assets/fonts/` (no font CDN: the page must not depend on one, and the
specimen round proved the local browser can't be trusted to fetch them).

## Sections, in order

1. **Top bar** — "Zulfiqar Ali" small at the left; role line centre-left
   ("Full-Stack Web Developer & AI Agent Engineer"); one button at the
   right: "Start a project" → the enquiry section. Hairline under.
2. **Opening statement** — short and plain: who, what, where (Islamabad,
   working worldwide), and the one fact that frames everything below:
   every project listed is live and can be used, not screenshotted.
   Name stays small; the work is enormous below.
3. **The Index** (the signature — see Motion). Five entries, one per
   project, each a full-viewport beat:
   - clip-masked index number (01–05) that rolls as you scroll
   - project name at display scale
   - one-line claim carrying a result-shaped fact
   - two or three lines of story, from the project's real case study
   - meta line: what it is · where it's set
   - links: **Visit the live site** · **Read the case study** (Contra)
   Entries render from one data file (`js/projects.js`) — adding a project
   later = adding one entry + one film.
4. **How I work** — the process as four real steps (Scope, Design, Build,
   Launch & after), each a short paragraph, no cards. Beside it, prices
   published, per the Contra market research:
   - Websites from **$1,500**
   - AI agents & MVPs from **$5,000**
   - Ongoing work **$75–$100/hr**
   Services named plainly: business websites, landing pages, e-commerce
   stores, AI agents & automation for small businesses.
5. **About** — typographic. Name, Islamabad, the combination that is the
   differentiator (full-stack web developer *and* AI agent engineer), how
   he works with clients abroad, the professional email once it exists.
6. **Enquire** — the one CTA, full width: a short form (name, email,
   what we're building, budget range) that composes an email to the
   configured address, plus the direct route: Contra profile link and the
   email itself, written out.
7. **Footer** — name, domain, the five live links, © 2026.

## Motion — one system only

**The synced index.** Number, list, preview and progress read one scroll
position and move as one system (the Codegrid SOTD pattern, from the
research): on desktop a sticky stage carries the clip-masked number column,
the active project's cover-loop film, and a progress rule that fills across
the whole index; scrolling the entries rolls the number, swaps the film and
advances the rule. Lenis + GSAP ScrollTrigger on one clock
(`gsap.ticker`), the stack the research documents.

- Films autoplay muted + looped **only** while their entry is active /
  on screen; paused off-screen; under `prefers-reduced-motion` they don't
  autoplay at all — poster stills stand in.
- On touch / narrow screens the stage dissolves: each entry carries its
  own film inline, tap to open the links.
- Everything else is interface motion only: <300ms, custom ease-out
  (`cubic-bezier(0.23, 1, 0.32, 1)`), press scale 0.97. No preloader,
  no custom cursor, no fade-up-on-every-section.

## Config

One file — `js/config.js` — holds the contact identity:

```js
window.SITE = {
  email: "hello@zulfiqarali.tech", // PLACEHOLDER — confirm the mailbox
                                    // once Titan Email is activated on
                                    // the domain, then change it here only.
  contra: "https://contra.com/zulfiqar_ali_z0afwtvh"
};
```

The enquiry form and every email link on the page read from this one spot.

## Files

- `index.html` — the page (entries rendered from the data file)
- `css/styles.css` — tokens first; everything references them
- `js/config.js` — contact identity (above)
- `js/projects.js` — the index data: one entry per project
- `js/main.js` — Lenis + ScrollTrigger sync, film play/pause, form
- `assets/films/` — the five silent cover loops (from the Contra films)
- `assets/stills/` — poster frames, one per project
