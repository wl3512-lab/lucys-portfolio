# Shipping Other Work (1 Dec 2026)

The pages and covers are on branch `claude/inspiring-dijkstra-754quf`, folder `drafts/other-work/` (read its
`README.md`). This folder adds Lucy's answers and the footer change. Both ship from `ui_kits/portfolio/` on Lucy's
Mac with `bash deploy.sh`. A cloud session can't reach that folder, so none of this is live yet.

## Lucy's answers (1 Dec 2026)

- **"How might…?" lines: approved as drafted.** H2Know: "How might a plant ask for water before it's too late?"
  Eternal Wreckening: "How might a phone game let you feel the threat, not just see it?"
- **H2Know statistic: approved to leave out** ("$48 billion / 67% of plant parents"; its 2007 source does not
  support a 2024 figure).
- **Off hours goes in the footer's Pages list**, after Other work. Neither the menu nor the footer linked
  `off-hours.html`, and after this change it is the only page that lists the four art pieces.

## The footer change

`components/site-footer.js` here is the live file from lucyliu.xyz on 1 Dec, with one link added and a comment line
explaining it:

```js
      { text: 'Other work', href: 'other-work.html' },
      { text: 'Off hours', href: 'off-hours.html' },
      { text: 'How I made this site', href: 'portfolio-pet.html' }
```

If the source's footer matches the live one, copy the file over. If not, add just that line by hand. Update any test
that counts the footer's links (Pages goes from 6 to 7).

## What was checked from the cloud session (1 Dec, about 19:00 UTC)

The draft pages, covers and new footer were served on top of lucyliu.xyz as it is today, everything else fetched
live. Checked at 1440 x 900 and iPhone 14:

- `other-work.html`, `h2know.html`, `eternal-wreckening.html`: no console errors, no failed requests, no sideways
  scroll, no broken images. About 82, 351 and 373 words.
- Footer on Other work, Off hours, H2Know and the home page: Off hours shows under Pages and links to
  `off-hours.html`; no errors and no sideways scroll.
- Off hours lists Demon Nights, Audio Reactive, Anticipation, Arrested Motion, Agar Alphabet and Telnex. On the
  iPhone the browser abandons loading `assets/audio-reactive/cover-reel.mp4` (net::ERR_ABORTED). That happens on
  the live page today too; this change doesn't touch it.
- The live pages match what the drafts were built from, apart from the `?v=` codes deploy.sh adds.
- In the 27 Nov copy of the source in this repo, only `other-work.html` and `sitemap.xml` link to
  `soundcloud-critique.html` and `undertheweather.html`. Search the real source again before shipping.

## Notes for the session on the Mac

- **`?v=` codes:** the drafts carry the codes deploy.sh adds (e.g. `styles.css?v=2b48da25`). The source uses its
  own (e.g. `styles.css?v=224`, or none on `components/*.js`). Swap them for the source's so deploy.sh can add
  fresh codes.
- **`sitemap.xml`:** edit the source's copy, not the live one (they differed on `portfolio-creature.html` on 1 Dec).
  Remove the two cut pages, add `https://lucyliu.xyz/portfolio-pet.html`, and set `lastmod` to 2026-12-01 for
  other-work, h2know and eternal-wreckening.
- **Still to run on the Mac:** `npm test` (update what expects the old Other Work, H2Know and Eternal Wreckening),
  any dry run in deploy.sh, `bash deploy.sh`, then check the live pages and sitemap and note the deployment ID.
