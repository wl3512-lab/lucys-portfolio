# Other work, redesigned (1 Dec 2026)

Lucy, 1 Dec: "redesign other work all other case studies and covers, omit useless case studies/works", and "i want
somped logo in middle and pictures of tooth gem work around it". Built against the live site as of 1 Dec (the five
main case studies were already on the narrative template). **Not shipped**; it ships from `ui_kits/portfolio/`.

## What changed

| File | Change |
| --- | --- |
| `other-work.html` | Design and code only: sompednyc, H2Know, Eternal Wreckening, three across, still covers that show the work (no title printed into the picture), then All work and Off hours links. Live visuals and art live only on Off hours (Lucy's pick). The category sentence and the cover reels are gone from this page. |
| `assets/other-work/somped.webp` | The s0mped cover: the wordmark (`assets/somped-vector.svg`) on cream in the middle, the six gem-work photos from `assets/gems/sets/` around it. |
| `assets/other-work/h2know.webp` | The Arduino prototype wired into the plant (slide 19) beside the app's Jeremy screen (slide 22), on the brand teal. |
| `assets/other-work/eternal-wreckening.webp` | The character-select screen (frame 19), both characters whole, over a darkened blur of itself. |
| `h2know.html`, `eternal-wreckening.html` | Rebuilt on `case-narrative.css` (the live version), from each page's own words and pictures: about 350 words each, down from 468 and 545, and 7 and 10 pictures, down from 12 and 15. |

**Cut** (Lucy's picks): SoundCloud Critique (`soundcloud-critique.html`) and Under the Weather (`undertheweather.html`).
Only `other-work.html` linked them; the sitemap lists both. Keep the files on disk, unlinked.

## For Lucy to approve

- Each rebuilt page needed a "How might…?" line that the old page did not have. Drafted: H2Know, "How might a plant
  ask for water before it's too late?"; Eternal Wreckening, "How might a phone game let you feel the threat, not just
  see it?". Eternal Wreckening's third problem ("A dark, painterly scene can swallow the controls") is drawn from its
  old line "the interface stays readable".
- H2Know's "$48 billion / 67% of plant parents" statistic is left out (its 2007 source did not support a 2024 figure).
- `cv.html` still lists Under the Weather as a one-line coursework item; left as is.

## To ship (in `ui_kits/portfolio/`)

1. Copy `other-work.html`, `h2know.html`, `eternal-wreckening.html` and `assets/other-work/` into the site. Match the
   `?v=` suffixes to the site's current ones if `deploy.sh` stamps them.
2. `sitemap.xml`: remove `undertheweather.html` and `soundcloud-critique.html`; add `portfolio-pet.html` (missing
   since FILE 06 shipped).
3. Update the tests and browser checks that expect the old Other Work (eleven cards, three groups) and the old
   H2Know / Eternal Wreckening layouts (case-spreads).
4. Checks at 1440 x 900 and iPhone 14: no console errors, no failed requests, no sideways scroll (all three pages
   passed on a copy of the live site, 1 Dec). Then `bash deploy.sh` and confirm on lucyliu.xyz.

`cover-sources/` holds the two HTML compositions the covers were rendered from (1440 x 960 at 1x).
