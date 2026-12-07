# 2026-12-07 · Final Master Deck and Week 8–11 materials

**Why:** the final exam covers Weeks 8 to 11 and the Digital Security Act 2018. The hub only had material up to the midterm (Weeks 1–5).

**Source material:** `final.rar` (Week 8–11 lesson notes, two DSA 2018 handouts, the Fall 2025 and Spring 2024 final papers) plus three extra links: [CyberTalents](https://cybertalents.com/blog/what-is-cyber-crime-types-examples-and-prevention) and [Coursera](https://www.coursera.org/articles/types-of-cyber-attacks) for Week 8, [LearnFree on YouTube](https://www.youtube.com/watch?v=2q91vTvc7YE) for Week 9.

## Added

| File | What |
|---|---|
| [`decks/final/index.html`](../decks/final/index.html) | Final Master Deck, 51 slides in six parts: Week 8, Week 9, Week 10, Week 11, DSA 2018, past finals. Two quizzes, two sets of flip cards, model answers for every past-paper question |
| [`files/notes/week-8-lesson-1-computer-crime.pdf`](../files/notes/week-8-lesson-1-computer-crime.pdf) | Week 8 L1 (4 pages) |
| [`files/notes/week-8-lesson-2-piracy-malware-hacking.pdf`](../files/notes/week-8-lesson-2-piracy-malware-hacking.pdf) | Week 8 L2 (7 pages) |
| [`files/notes/week-9-lesson-1-open-source-movement.pdf`](../files/notes/week-9-lesson-1-open-source-movement.pdf) | Week 9 L1 (7 pages) |
| [`files/notes/week-9-lesson-2-open-source-and-censorship.pdf`](../files/notes/week-9-lesson-2-open-source-and-censorship.pdf) | Week 9 L2 (5 pages) |
| [`files/notes/week-10-lesson-1-censorship-and-data-protection.pdf`](../files/notes/week-10-lesson-1-censorship-and-data-protection.pdf) | Week 10 L1 (7 pages) |
| [`files/notes/week-10-lesson-2-internet-censorship-and-privacy.pdf`](../files/notes/week-10-lesson-2-internet-censorship-and-privacy.pdf) | Week 10 L2 (4 pages) |
| [`files/notes/week-11-lesson-1-privacy-identity-cii-investigation.pdf`](../files/notes/week-11-lesson-1-privacy-identity-cii-investigation.pdf) | Week 11 L1 (5 pages) |
| [`files/notes/week-11-lesson-2-censorship-law-bangladesh.pdf`](../files/notes/week-11-lesson-2-censorship-law-bangladesh.pdf) | Week 11 L2 (6 pages) |
| [`files/notes/dsa-2018-key-sections.pdf`](../files/notes/dsa-2018-key-sections.pdf) | DSA 2018 Key Sections handout (3 pages) |
| [`files/notes/dsa-2018-sample-qa.pdf`](../files/notes/dsa-2018-sample-qa.pdf) | DSA 2018 Sample Questions and Answers (4 pages) |
| [`files/past/final-previous-questions-fall25-spring24.pdf`](../files/past/final-previous-questions-fall25-spring24.pdf) | SE441 final papers, Fall 2025 and Spring 2024 (3 scanned pages) |
| [`AGENT.md`](../AGENT.md) | Rules for AI agents and contributors |
| [`REFERENCES.md`](../REFERENCES.md) | Every source the decks use |
| [`log/`](./README.md) | This change log |

## Changed

| File | What |
|---|---|
| `tools/library.src.js` → [`data/library.enc.js`](../data/library.enc.js) | Final deck first in Slides (so the hero dock shows it); LearnFree video; ten notes; **Past Questions** shelf switched on with the papers; new **Extra Reading** shelf with the two articles. Rebuilt with the existing password |
| [`data/library.js`](../data/library.js) | Kept in sync with the source (see AGENT.md §6 about this file) |
| [`index.html`](../index.html) | Cards whose `href` starts with `http(s)://` now get an "Article" badge and open in a new tab; hero counters include past papers and articles; Final deck added to the call-to-action and footer; new terms in the rotating text and marquee; study-path step says Weeks 1 to 11 |
| [`README.md`](../README.md) | Hub table, "Final exam update" section, Deck 3 slide map, project structure, law-change notes, References and contributor sections |
| [`GUIDE.md`](../GUIDE.md) | How to add a past paper and an outside article; `ext` icon; warning about `data/library.js`; new decks should copy `decks/final/` |

## Content decisions

- **Law updates are marked, not silently applied.** The notes teach the DSA 2018. The deck keeps it as the exam answer and adds one-line updates: Cyber Security Act 2023, Cyber Security Ordinance 2025, Cyber Security Act 2026, Personal Data Protection Ordinance 2025. Sources are in [REFERENCES.md](../REFERENCES.md).
- **Section numbers.** The *Key Sections* handout and the *Sample Q&A* number some DSA sections differently from the official English text (CII, investigation, evidence, agency, s.25 penalty). Slide 39 shows both, with advice on what to write in the exam.
- **Copyright Act 2023 section numbers** (slide 45) come from secondary legal sources, not the official Bangla text. The slide says to check them on bdlaws before quoting.
- **Past-paper answers** are written to the marks shown on the paper and end with a verdict where the verb is Evaluate or Assess.

## Checks run

- Rendered all 51 slides at 1280 × 720 with Playwright: nothing overflows the stage and there are no console errors.
- Clicked through both quizzes and the flip cards.
- Unlocked the hub with the password and opened the Slides, Past Questions and Extra Reading shelves.
- Decrypted the rebuilt `data/library.enc.js` and confirmed 7 categories (3 decks, 15 videos, 20 notes, 1 lecturer deck, 1 practice set, 1 past paper, 2 articles).
