# Grammarway 4 study route

A colourful, single-page study companion for the upper-intermediate grammar book *Grammarway 4* (Jenny Dooley & Virginia Evans, Express Publishing). It covers all 12 units plus the appendices. The book's exercises are not included.

Open `index.html` in any browser. It needs no install and works offline (only the two web fonts load from Google Fonts).

## What's inside

**Study station**
- **Today page**: your starting point.
  - a daily goal ring with your streak
  - cards due for review (spaced repetition: a card you know comes back after 1, 2, 4, 8, 16 and 32 days; one you miss comes back in 10 minutes)
  - the next topic to learn, with a few new cards
  - a focus timer (25, 15 or 5 minutes)
  - two settings: daily goal and text size
- **Highlights and notes**:
  - Select words in any rule to highlight them in yellow, green or pink, or add them to that topic's notes. Tap a highlight to remove it.
  - Each topic has a **My notes** box that saves as you type. It sits beside the rules on tablets and desktops.
- **Notes page**: every note and highlight, topic by topic, searchable, with **Copy all notes**. The main search also finds your notes.
- **Phones and tablets**:
  - a bottom tab bar on phones
  - swipe flashcards (right = got it, left = still learning)
  - large touch targets, and a layout that adapts to tablets
  - installable as an app and usable offline when served over HTTPS (for example on Vercel)

**Question bank**
- **15 hard tests, 360 original questions** at about Cambridge B2–C1 level. Tests 1–12 each cover one unit, and Tests 13–15 are mixed final exams. Together they cover all 83 topics.
- **Every test has 3 parts of 8 questions**: A · choose the correct answer, B · find the error, C · rewrite the sentence with a key word.
- **Optional settings**: a 25-minute exam timer, and "How sure are you?" ratings on each answer.
- **Results**:
  - your score, each part's score and your time
  - topics to review, linked to their pages
  - **sure but wrong** (blind spots) and **not sure but right** (hidden strengths)
  - a full answer review with explanations
  - "Retry only the ones I missed"

**Motivation, based on learning research**
- **Daily challenge**: one hard question a day from the bank, with its own streak.
- **Energy check-in**: tell the Today page how you feel (low, OK or great) and it suggests a session that fits.
- **Badges**: 10 milestones, such as a 7-day streak, 100% on a practice set, or all 15 tests finished.
- **Explain it in your own words**: a button in each topic's notes that adds a short self-explanation template.

**Material**
- **Practice worksheets**: 495 original exercises covering all 83 topics, in the formats the book uses: choose the answer, complete the sentence, find the mistake, rewrite with a key word, and word formation. Answers are checked instantly with explanations. Checking ignores capitals and punctuation and accepts contractions like *don't* / *do not*. Best scores are saved, mistakes appear in **History → Exercise misses**, and each set points to the book pages for that unit's own exercises. Open them from a topic's **Practice** tab or a unit's **Practice** tab.
- **An example sentence on every flashcard**: grammar cards, phrasal verbs, prepositions, irregular verbs and words often confused.

- **Route map**: the 12 units are stops on a winding road, and each stop fills in as you learn it.
- **Each unit** has four tabs:
  - **Rules**: every theory point in short form, with an example.
  - **Flashcards**: one card for each key point and each rule.
  - **Common mistakes**: tap to strike out the wrong version and see the fix.
  - **Quiz**: multiple choice, with explanations and a best score.
- **Clear flashcards**: every key card asks a specific question, and every answer includes an example sentence. Rule cards show their topic and ask you to explain the rule with an example.
- **Topics**: every grammar point in the book has its own page with just its rules and flashcards. Find them on the Topics page, or search for everyday words like *articles*, *gerund*, *if*, *modal*, *passive* or *relative clauses*.
- **Flashcard filters**: All, Still learning, New, Often wrong, Forgotten.
- **Mixed review**: cards and a quiz drawn from whichever units you choose.
- **Toolkit**:
  - irregular verbs (a table and a typing drill)
  - phrasal verbs
  - prepositions, with a cover mode
  - tense and passive tables
  - spelling rules
  - words often confused
- **History page**:
  - card reviews, accuracy, a day streak and a 14-day activity chart
  - lists of cards you often get wrong, forgotten cards, quiz misses and missed verbs, each with a one-click practice option
  - a log of recent activity
  - a **Backup** tab to copy all progress as text and restore it on another device or browser, or reset it
- **Search** shows matching topics first, then every matching rule, card, mistake, verb and phrase.

## Saved data

Progress lives in the browser's `localStorage` under the key `gw4-route-v1`. Nothing is sent anywhere. Clearing the browser's site data erases it, so use **History → Backup** to keep a copy.

| Field | Meaning |
|---|---|
| `known` | cards marked “Got it” |
| `hist[cardId]` | `s` seen, `y` right, `n` wrong, `f` times forgotten (known, then wrong), `t` last seen, `r` last result |
| `qmiss` | quiz questions answered wrongly: your answer, the right one, times missed and times right since |
| `vmiss` | irregular verbs missed in the drill |
| `best` | best quiz score per unit and for the mixed quiz |
| `days`, `log` | answers per day, and the last 300 answers |
| `srs[cardId]` | spaced repetition: `b` box (0–6) and `due` time |
| `notes["unit-section"]` | your notes for each topic |
| `hl["unit-section-rule-d/e"]` | highlights: text `t` and colour `c` (`y`, `g`, `p`) |
| `goal`, `fs` | daily goal and text size |
| `tbest`, `tlog` | best score and attempts for each test |
| `dc`, `mood`, `badges`, `bankOpt` | daily challenge results, energy check-ins, earned badges, test settings |
| `xbest`, `xmiss` | best practice score per topic, and how often each exercise was missed |

## Editing

The source is in `src/`:

- `src/shell.html`: page structure and styles.
- `src/app.js`: app logic (views, flashcard player, quiz, history, search).
- `src/data1.js` to `src/data3.js`: units 1–4, 5–8 and 9–12 (rules, cards, mistakes, quiz).
- `src/cards.js`: key flashcards for each unit as `[question, answer, example, section index]`.
- `src/topics.js`: extra search words for each topic.
- `src/ex1.js`–`src/ex3.js`: practice exercises, keyed by `"unit-section"`. Formats: `c` choose, `g` gap, `f` find the mistake, `t` rewrite with a key word, `w` word formation.
- `src/tests1.js`–`src/tests3.js`: the question bank (15 tests × 3 parts × 8 questions). Same item formats as the practice sets, plus a topic key at the end.
- `src/examples.js`: example sentences for phrasal verbs, prepositions and irregular verbs.
- `manifest.webmanifest`, `sw.js`, `icon*.png`, `icon.svg`: installable app and offline support.
- `vercel.json`: hosting settings for Vercel.
- `src/lists.js`: irregular verbs, phrasal verbs, prepositions, tense tables and spelling rules.

After you edit, rebuild the single file:

```sh
python3 build.py
```

## Deploying on Vercel

The repo is a static site, so there's no build step on Vercel:

1. In Vercel, choose **Add New → Project** and import `myfedoraacc-star/grammarway4`.
2. Set **Framework Preset** to **Other**. Leave the build command empty and keep the output directory as the root.
3. Deploy. Every push to `main` redeploys automatically.

`vercel.json` makes sure the offline worker (`sw.js`) and `index.html` always update promptly, and that the manifest is served correctly. On a phone, open the site and choose **Add to Home Screen** to install it.

## Publishing with GitHub Pages

In the repo's **Settings → Pages**, choose **Deploy from a branch**, then `main` and `/ (root)`. The app will be served at `https://<user>.github.io/grammarway4/`.

## Note on content

The rule summaries and example sentences are rewritten for revision and are not copied from the book. The book itself, its scans and its exercises are not part of this repository. The practice exercises are original, written to match each topic.
