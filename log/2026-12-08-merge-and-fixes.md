# 2026-12-08 · Merge Final update into root and fix deck/doc issues

**Why:** `Professional-Ethics-final-update/` contained only the incremental Final exam update files (leaving pre-final decks, Week 1–5 notes, videos, and root site assets in the parent directory). Merged it into the repository root so all materials from Week 1 through Week 11 + DSA 2018 + Past Finals live together cleanly on GitHub Pages.

## Merged into root

- [`index.html`](../index.html), [`README.md`](../README.md), [`GUIDE.md`](../GUIDE.md), [`AGENT.md`](../AGENT.md), [`REFERENCES.md`](../REFERENCES.md)
- [`decks/final/index.html`](../decks/final/index.html) (51 slides)
- [`files/notes/`](../files/notes/) (Weeks 8–11 + `dsa-2018-key-sections.pdf` + `dsa-2018-sample-qa.pdf` alongside existing Weeks 1–5 PDFs)
- [`files/past/final-previous-questions-fall25-spring24.pdf`](../files/past/final-previous-questions-fall25-spring24.pdf)
- `tools/library.src.js`, [`data/library.js`](../data/library.js), [`data/library.enc.js`](../data/library.enc.js)
- [`log/README.md`](./README.md) and [`log/2026-12-07-final-deck.md`](2026-12-07-final-deck.md)
- Removed the temporary `Professional-Ethics-final-update/` subfolder after confirming all 22 files matched identically.

## Fixed

| File | What |
|---|---|
| [`decks/mid/index.html`](../decks/mid/index.html) | Replaced raw LaTeX `$\text{...}$` on Slide 8 with clean HTML, corrected Slide 12 scenario count (`১২টি`), and added `hashchange` URL navigation support |
| [`decks/final/index.html`](../decks/final/index.html) | Clarified DSA 2018 `s.17` vs `s.18` penalties on Slide 38 and updated Slide 51 Week 9 summary from 5 to 6 censorship methods (matching Slide 21) |
| [`index.html`](../index.html) | Prevented `.txt` guide cards (`mid-syllabus.txt`) from displaying `"PDF"` badge/meta when `it.meta` is set |
| [`README.md`](../README.md) | Fixed Deck 2 (Midterm Master Deck) slide map numbering to match actual slides 1–37, updated `og:image` deployment note for all decks, and updated `mid/index.html` slide count note |
| [`AGENT.md`](../AGENT.md) | Removed the resolved Deck 2 slide-map item from §6 Known issues |

## Checks run

- Verified all 25 `file:` paths (10 pre-final notes, 10 final notes/DSA handouts, 1 lecturer slide deck, 1 past-papers PDF, 1 syllabus text file, 2 MP4 videos) and 3 relative deck `href:` paths (`decks/ethics/`, `decks/mid/`, `decks/final/`) exist with exact case-sensitive filenames for GitHub Pages.
- Verified HTML tag balance, zero duplicate IDs, JS syntax, Markdown links, and `data/library.enc.js` decryption with `ethics441`.
