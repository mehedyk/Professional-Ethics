# AGENT.md

Instructions for AI coding agents (and people) who change this repository. Read this file before you edit anything. Then read [README.md](README.md) for what the site is and [GUIDE.md](GUIDE.md) for the step-by-step recipes.

## 1. What this repo is

A static study hub for **SE 441 Software Engineering Professional Ethics** (Daffodil International University). It deploys to GitHub Pages from the root of `main`. There is no framework and no build step for the pages. The only build step is encrypting the library.

| Path | What it is | Edit it? |
|---|---|---|
| [`index.html`](index.html) | The hub: password gate, library shelves, video/PDF modal, planet scene | Only for UI changes |
| `tools/library.src.js` | **The source of every card on the hub.** Git-ignored | Yes, for content |
| [`data/library.enc.js`](data/library.enc.js) | Encrypted library the hub loads | Never by hand; rebuild it |
| [`data/library.js`](data/library.js) | Plain-text copy of the library, committed | Keep in sync or delete (see §6) |
| [`tools/build-library.mjs`](tools/build-library.mjs) | Encrypts the library | Rarely |
| [`decks/ethics/`](decks/ethics/) | Deck 1: Ethics from Zero (32 slides) | Yes |
| [`decks/mid/`](decks/mid/) | Deck 2: Midterm Master Deck (Weeks 1–5) | Yes |
| [`decks/final/`](decks/final/) | Deck 3: Final Master Deck (Weeks 8–11, DSA, past finals; 51 slides) | Yes |
| [`files/notes/`](files/notes/) | Lesson-note PDFs and DSA handouts | Add files |
| [`files/past/`](files/past/) | Past exam papers | Add files |
| [`files/sirs-slides/`](files/sirs-slides/), [`files/syllabus/`](files/syllabus/), [`files/videos/`](files/videos/) | Lecturer PDFs, review notes, MP4s | Add files |
| [`log/`](log/) | Dated change log | **Add an entry for every change** |
| [`REFERENCES.md`](REFERENCES.md) | Every source the decks rely on | Add sources you use |
| `drive-download-*/` | Raw uploads kept as received | Do not edit or link to |

## 2. Commands

```bash
# preview (YouTube embeds need http, not file://)
python3 -m http.server 8000            # then open http://localhost:8000

# after ANY change to tools/library.src.js
node tools/build-library.mjs ethics441 # Node 18+; writes data/library.enc.js
cp tools/library.src.js data/library.js   # only while data/library.js is still committed
```

The hub password is `ethics441`. If `tools/library.src.js` is missing (it is git-ignored), recreate it by decrypting `data/library.enc.js` with that password using the same PBKDF2 + AES-GCM parameters as `build-library.mjs`, or copy `data/library.js`.

## 3. Library rules

- Each category becomes a tile; each item becomes a card. Category ids in use: `slides`, `videos`, `notes`, `sirs`, `practice`, `past`, `reading`.
- An item has exactly one of `youtube`, `file` or `href`.
  - `file` ending in `.mp4` = video, other `file` = PDF/text reader.
  - `href` relative (`decks/final/`) = interactive deck, same tab.
  - `href` starting with `http(s)://` = outside article: "Article" badge, opens in a new tab.
- Put a new deck **first** in `slides` if it should appear in the hero "Jump back in" dock (the dock shows the first item of `slides`, `videos` and `notes`).
- Icons: `slides | play | notes | present | quiz | paper | ext`.
- Files: lowercase, hyphens, no spaces (`week-8-lesson-1-computer-crime.pdf`). GitHub Pages is case-sensitive. Fill in `pages` with the real page count (`pdfinfo file.pdf`).
- The hero counters in `index.html` (`var stats = [...]`) only count categories listed there. Add new category ids to that list.

## 4. Deck rules

Every deck is one self-contained `index.html`: a fixed 1280 × 720 `#stage` scaled to the window, `<section class="slide">` blocks, CSS in the head, script at the end. Keep it that way: no external JS, no build.

**Start a new deck by copying [`decks/final/index.html`](decks/final/index.html)**; it has every component.

| Class | Use |
|---|---|
| `slide` / `slide title` | Normal slide / centred title or part divider. `data-t="..."` sets the bottom-left caption |
| `slide roomy` | Bumps `.small` text up a size on slides with spare space |
| `r` + `l` `rt` `z` `d` | Reveal on entry; direction left, right, zoom, down. Order is automatic (capped at 10) |
| `chip` | Red stamp above the title: week, lesson, or past-paper reference |
| `h2.t` | Slide title with the animated underline |
| `card` + `a` `t` `r2` `g` `b` | Card with a coloured left edge (ochre, teal, red, green, blue) |
| `call` + `t` `r2` `g` | Highlighted callout; use for definitions, exam tips, conclusions |
| `ans` + `.lbl` + `.marks` | Dashed "model answer" box in English, with a label and a marks badge |
| `tbl` / `tbl sm` | Ruled table / compact table. `td.c` centres; `.yy` green, `.nn` red |
| `flow` + `node` + `arrow` | Horizontal process. `down` for a vertical arrow |
| `layer` | Stacked level boxes (e.g. Explain → Analyze → Evaluate) |
| `flip` (+ `onclick="this.classList.toggle('on')"`) with `.face` and `.face.bk` | Tap-to-reveal card |
| `balance` (`--tilt`) | Animated scale: `.post .base .beam .pin .pan.l .pan.rr .cup` |
| `tl` + `ev` / `ev now` | Horizontal timeline |
| `data-hook="quiz1"` | Slide whose quiz renders on entry. Questions live in the `Q1` / `Q2` arrays in the script; `makeQuiz(Q, n)` wires them up |

After adding or removing slides, update the counter text in `#ui` (`1 / 51`), the slide map in README, and any "slide N" references in README, the deck itself and the log.

## 5. Writing rules (content)

- **Bangla for explanations, English for definitions and model answers.** Students write the exam in English; the decks teach in Bangla.
- Model answers must fit the marks: roughly one developed point per mark, and every "Evaluate/Assess" answer ends with a clear "Therefore, …" verdict.
- Use the course notes as the primary source. When you add anything from outside (an article, a law update), say so on the slide ("Extra", "হালনাগাদ") and add it to [REFERENCES.md](REFERENCES.md).
- Bangladesh law changes often. Do not state a current law from memory; check it and cite the source. Known facts as of December 2026:
  - DSA 2018 → Cyber Security Act 2023 → Cyber Security Ordinance 2025 (May 2025) → Cyber Security Act 2026 (passed April 2026; amended June 2026). Exams still ask about the DSA 2018.
  - Personal Data Protection Ordinance 2025 approved 9 October 2025 and gazetted in November 2025.
  - The *DSA 2018 Key Sections* handout uses some section numbers that differ from the official English text (CII s.56/57 vs s.15/17; investigation s.48 vs s.40; s.25 penalty 5y/10 lakh vs 3y/3 lakh). Slide 39 of the Final deck lists them. Keep the handout numbers where a question uses them, and show the official ones next to them.
- No paragraphs copied from outside articles. Paraphrase and link.
- Do not put real people's photos in decks.

## 6. Known issues (decide before "fixing")

- `data/library.js` is a committed plain-text copy of the library. It makes the password gate decorative, because anyone can read every title and file path without the password. Either delete it and stop committing it, or keep it in sync. Ask the owner before deleting it.
- The PDFs in `files/` are other people's work. GUIDE.md's "Before you make the repo public" section applies.

## 7. Before you commit

1. Rebuild the library if you touched it, then open the hub, unlock it, and click the new cards.
2. Open each changed deck and step through every slide at 1280 × 720. Nothing may run past the bottom edge (about y = 690, above the footer controls) or overlap.
3. Check the browser console for errors.
4. Add a log entry: copy the newest file in [`log/`](log/), name it `YYYY-MM-DD-short-topic.md`, and link it from [`log/README.md`](log/README.md).
5. Commit per logical change. `autocommit.py` makes one commit per file if you prefer that style.
