# Grammarway 4 study route

A colourful, single-page study companion for the upper-intermediate grammar book *Grammarway 4* (Jenny Dooley & Virginia Evans, Express Publishing). It covers all 12 units plus the appendices. The book's exercises are not included.

Open `index.html` in any browser. It needs no install and works offline (only the two web fonts load from Google Fonts).

## What's inside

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

## Editing

The source is in `src/`:

- `src/shell.html`: page structure and styles.
- `src/app.js`: app logic (views, flashcard player, quiz, history, search).
- `src/data1.js` to `src/data3.js`: units 1–4, 5–8 and 9–12 (rules, cards, mistakes, quiz).
- `src/cards.js`: key flashcards for each unit as `[question, answer, example, section index]`.
- `src/topics.js`: extra search words for each topic.
- `src/lists.js`: irregular verbs, phrasal verbs, prepositions, tense tables and spelling rules.

After you edit, rebuild the single file:

```sh
python3 build.py
```

## Publishing with GitHub Pages

In the repo's **Settings → Pages**, choose **Deploy from a branch**, then `main` and `/ (root)`. The app will be served at `https://<user>.github.io/grammarway4/`.

## Note on content

The rule summaries and example sentences are rewritten for revision and are not copied from the book. The book itself, its scans and its exercises are not part of this repository.
