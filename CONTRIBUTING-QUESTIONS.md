# Adding or fixing questions

All questions live in **`data/advanced.js`**. You can edit it directly on the GitHub website: open the file, click the pencil icon, make the change, then **Commit changes**. The site checks your edit automatically and only updates if the check passes. You'll see a green tick or a red cross in the **Actions** tab.

## The format

Each question is one line between `{` and `}`, followed by a comma:

```js
  {"id": "ADV-N077", "section": 3, "question": "A series tuned circuit has L = 10 µH and C = 100 pF. Its resonant frequency is closest to:", "correct": "5.03 MHz", "wrong": ["50.3 MHz", "15.9 MHz", "1.59 MHz"], "explain": "f = 1 / (2π√(LC)) = 1 / (2π × √(10×10⁻⁶ × 100×10⁻¹²)) = 1 / (2π × 3.16×10⁻⁸) ≈ 5.03 MHz.", "source": "New (syllabus 3.3)", "check": true},
```

| Field | What to put |
|---|---|
| `id` | A unique code. For new questions use the next free `ADV-N` number (search the file to check). **Never reuse an id**, even from a deleted question. |
| `section` | The syllabus chapter: 1 Electrical, EM & radio theory · 2 Components · 3 Circuits · 4 Receivers · 5 Transmitters · 6 Antennas & lines · 7 Propagation · 8 Measurements · 9 Interference & immunity · 10 Safety |
| `question` | The question text. |
| `correct` | The one right answer. |
| `wrong` | **Exactly three** wrong answers, in square brackets. |
| `explain` | One or two sentences that *teach* why the answer is right. For a calculation, **work it through step by step** with the numbers. |
| `source` | Where it came from: `XML A123 (kept)`, or `New (syllabus 3.4)` naming the syllabus item. Shown to students in the review. |
| `check` *(optional)* | `true` keeps the question off papers until an instructor confirms it. New questions start as `true`. |
| `image` *(optional)* | A diagram file, for example `"assets/questions/my-diagram.svg"`. Upload the file into `assets/questions/` first. |
| `imageAlt` *(optional, required if there's an image)* | A short description of the diagram for screen readers. Don't give the answer away. |
| `imageCredit` / `imageCreditUrl` *(optional)* | For a photo from someone else: the credit line shown under the picture, e.g. `"Photo: Bidgee, CC BY 3.0, via Wikimedia Commons"`, and a link to the photo's page. Needed for CC BY and CC BY-SA photos. |
| `retired` *(optional)* | `true` hides the question from papers without deleting it. |

The site **shuffles the four options every time**, so it doesn't matter where the correct answer sits, and you should never write "All of the above" or "Both A and B".

### Copy-paste template

```js
  {"id": "ADV-NXXX", "section": 0, "question": "", "correct": "", "wrong": ["", "", ""], "explain": "", "source": "New (syllabus x.y)", "check": true},
```

## Rules for good questions

1. **One clearly correct answer.** It must be checkable against the ACMA Advanced syllabus and the course notes.
2. **Map it to a numbered syllabus item.** Every new question names the item it tests (for example `New (syllabus 4.3)`) in `source`. If you can't find one, it doesn't belong in this bank.
3. **Plausible wrong answers.** Use common mistakes, such as the series answer when the circuit is in parallel, or ×10 instead of ÷10.
4. **Check every calculation twice**, with a calculator, and work it through in `explain`.
5. **Australian English and units**: licence, colour, 230 V 50 Hz, Ω, µF, MHz. Leave a space between a number and its unit.
6. **Theory only.** Regulations are a separate paper and are not in this bank.
7. Use quotes `"` around text. If your text itself needs a double quote, write `\"`. Single quotes (') are fine as they are.

## Removing a question

Don't delete it. Add `"retired":true`:

```js
  {"id": "ADV-A010", "retired": true, "section": 1, ...},
```

That keeps ids stable, so students' saved progress still lines up.

## If the check fails

Open the failed run in the **Actions** tab. The message says which question id is wrong and why (for example "'wrong' must have exactly 3 answers"). Fix it and commit again. The live site keeps running the last good version in the meantime.
