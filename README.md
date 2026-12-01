# Portfolio — zulfiqarali.tech

Zulfiqar Ali's portfolio site. One long page built as an index of five
live products: scroll, and the number, the film and the progress rule
move together. Plain HTML/CSS/JS — no build step, no framework.

Run it:

```
python3 -m http.server 8000
```

then open http://localhost:8000.

## Adding a project

1. Add one entry to `js/projects.js` (name, claim, story, links).
2. Drop the project's silent cover loop into `assets/films/` and a poster
   frame into `assets/stills/`.

The index, the number column and the count all size themselves from the
data file.

## Files

- `index.html` — the page; the index entries render from the data file
- `DESIGN.md` — the direction this was built to, and why
- `css/styles.css` — tokens and the whole look (Barlow, self-hosted)
- `js/config.js` — the contact identity. One place: email + Contra
  profile. Everything on the page reads from here.
- `js/projects.js` — the five projects, as data
- `js/main.js` — the synced index (Lenis + GSAP ScrollTrigger on one
  clock, with an IntersectionObserver fallback), film play/pause, and
  the enquiry form, which composes an email — nothing is stored

## Notes

- The enquiry form opens the visitor's email app. There is no backend
  and no tracking.
- Under `prefers-reduced-motion` the films don't autoplay; poster
  frames stand in and the inline films get controls.
- `hello@zulfiqarali.tech` in `js/config.js` is the planned mailbox —
  it goes live when Titan Email is activated on the domain.
