# Advanced Theory Practice: Ipswich & District Radio Club (VK4WIP)

A free practice website for students working towards the **ACMA Advanced recognition certificate**. Every time a student starts, they get a **new random 50-question paper** built to the ACMA Advanced syllabus (February 2024, based on CEPT HAREC). It runs entirely in the browser and is hosted free on GitHub Pages.

> Practice questions written for the club's courses. These are not official ACMA examination questions.

It is a sibling of the club's Standard theory and Regulations practice sites, and uses the same engine.

## What students can do

- **Exam mode**: 50 questions, 90-minute timer, marked at the end. Pass mark 35/50 (70%).
- **Practice mode**: no timer. The answer and explanation appear after each question.
- **Topic drill**: 10, 20 or all questions from one syllabus chapter.
- **Weak spots**: the questions they've got wrong most often.
- **Formula sheet**: a club draft of the ACMA Advanced formula sheet (see *Before going live*).
- **Progress**: how much of the bank they've seen, recent scores and chapter strengths.

Papers favour questions the student hasn't seen yet, so they work through the whole bank of **276 questions** before seeing repeats. Regulations are a separate 30-question paper and aren't covered here.

Progress is stored **only in the student's own browser** on that device, under keys starting `vk4wip-adv:` so it never mixes with the other club portals. There are no accounts and nothing is sent anywhere.

## Before going live

1. The training officer reviews `review/adv_bank_review.csv`. Six questions are flagged `"check": true` (ADV-A026, ADV-A053, ADV-A073, ADV-A090, ADV-A123, ADV-A179) and are **left out of papers** until someone confirms them. To clear one, set `"check": false` in `data/advanced.js`. The automatic check warns, but doesn't fail, while any are still flagged.
2. Replace the draft formula sheet with the official ACMA Advanced text. It's one block in `index.html`, marked `FORMULA SHEET`, inside the `m-formulas` modal. Then change the "Club draft" note above it.
3. When the syllabus is re-checked, update `lastVerified` in `js/exam.js`. It shows in the footer as "Syllabus checked: …".

To try the flagged questions before they're cleared, set `includeUnchecked: true` in `js/exam.js` (don't leave it on for the live site).

## How the bank was built

The 283 Advanced questions from the 2020 WIA-era XML bank were checked one by one against the current ACMA Advanced syllabus:

| Result | Count |
|---|---|
| Kept | 194 |
| Rewritten (wrong answers fixed, modernised, typos) | 12 |
| Retired (analogue TV, duplicates, doubtful answers, valve detail) | 31 |
| Needs a diagram (pictures missing from the XML) | 46 |
| New questions on DSP, digital modes, noise, link budgets, PLL/DDS, SDR, propagation modes, safety | 76 |
| **Final bank** | **282** (6 flagged for instructor check) |

Every question carries a `source` field (for example `XML A010 (kept)` or `New (ACMA Advanced syllabus Feb 2024)`), shown in the answer review and in Instructor tools. `review/adv_audit.csv` has the decision on each legacy question, and `docs/ADVANCED-EXAM-BREAKDOWN.md` has the exam format, syllabus chapters and the club's weighting.

## Putting it online (one-time setup)

1. Create a new repository on GitHub (for example `vk4wip-advanced-practice`) under the club's or your account.
2. Upload everything in this folder (drag and drop on the GitHub website works). Include the hidden `.github` folder and `.nojekyll`. If drag-and-drop skips them, use GitHub Desktop or `git`.
3. In the repository go to **Settings → Pages**. Under **Build and deployment → Source** choose **GitHub Actions**.
4. Go to the **Actions** tab. The *Deploy to GitHub Pages* run will start (or re-run it). When it's green, the site is live at:
   `https://<owner>.github.io/<repo>/`

The site needs a **public** repository on a free GitHub account. Private repos need a paid plan for Pages.

## Adding diagram questions

`review/adv_needs_diagram.csv` lists 46 legacy questions whose pictures were missing from the XML: amplifier class curves, oscillator circuits, filters, colour bands, networks and symbols. To bring one back, redraw the diagram as an SVG, put it in `assets/questions/`, and add the question to `data/advanced.js` with `image` and `imageAlt` (see CONTRIBUTING-QUESTIONS.md). Use `ADV-` plus the CSV's `source_id` as the id (for example `ADV-A096`). The Standard portal's diagrams are a good template.

## Adding the club logo

Put the real club logo at `assets/logo.png` (around 120 px tall, transparent background works best). It appears in the header. If the file is missing, the header shows text only. Don't redraw or recolour the logo; use the official file.

## Changing the number of questions per section

Open `js/exam.js` and edit the `quota` numbers near the top. They must add up to 50. The automatic check (below) will fail if they don't.

## Sharing the same paper with a class

Every paper has a **paper code** (for example `K3F9QZ`). There are two ways to share one:

- Students enter the code on the home page, or open `https://<owner>.github.io/<repo>/#paper-K3F9QZ`.
- Instructors can go to **Instructor tools** (link in the footer) to make a paper, copy it as text to print, copy the answer key, or copy the student link.

A paper code gives the same questions in the same order to everyone, as long as the "Mix sections" box is set the same way.

## Editing questions

See **[CONTRIBUTING-QUESTIONS.md](CONTRIBUTING-QUESTIONS.md)**. In short: edit `data/advanced.js` on GitHub, commit, and the automatic check makes sure nothing is broken before the site updates.

`review/adv_bank_review.csv` lists every question in a spreadsheet for the instructor's sign-off. **Please have the bank reviewed by the course instructor before promoting the site to students.**

## Automatic checks

Every change runs two checks (see the **Actions** tab):

- `tools/validate-questions.mjs` checks for missing answers, duplicate options or ids, missing images, and chapters without enough usable questions, and warns about questions still flagged for checking.
- `tools/test-exam.mjs` checks that random papers have the right mix, papers are reproducible from their code, the 35/50 pass mark is applied correctly, flagged questions stay out, and so on.

If a check fails, the site is **not** updated, so a typo can't take the live site down.

To run the checks on your own computer (needs Node.js 18+): `npm run check`.

## Help page and printable guide

The site has a **How to use** page (`#help`, linked from the home page and footer) with screenshots, and the same guide as a PDF (`assets/help/guide.pdf`). If you change something students see, rebuild the screenshots and PDF:

```
npm i --no-save playwright && npx playwright install chromium
node tools/help-shots.cjs
```

## Files

```
index.html                  the website
css/style.css               look and feel (club colours)
js/app.js                   screens and buttons
js/exam.js                  paper generation and marking (quotas live here)
js/rng.js                   random numbers / paper codes
js/storage.js               saves progress in the browser
data/advanced.js            THE QUESTION BANK
assets/questions/           diagrams used by questions (none yet)
assets/logo.png             club logo
assets/help/                help-page screenshots and guide.pdf
tools/                      automatic checks, help-shots.cjs (help screenshots + PDF)
.github/workflows/          GitHub Actions: checks + publish to Pages
review/adv_bank_review.csv  the bank as a spreadsheet for sign-off
review/adv_audit.csv        decision on each legacy question
review/adv_needs_diagram.csv  46 questions waiting for diagrams
docs/ADVANCED-EXAM-BREAKDOWN.md  exam format, syllabus chapters, weighting
```

---
Ipswich & District Radio Club, Inc. · VK4WIP
