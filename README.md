# yelp-game-character-review-generator

[![make.fun · u-azazex-your-game-character-s-one-line-yelp-review-d1c01153](https://make.fun/badge/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153.svg)](https://make.fun/bounty/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-game-character-s-one-line-yelp-review-d1c01153)
[![rank](https://make.fun/badge/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153/ttksdhz/yelp-game-character-review-generator/rank.svg)](https://make.fun/bounty/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-game-character-s-one-line-yelp-review-d1c01153)
[![reward](https://make.fun/badge/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153/ttksdhz/yelp-game-character-review-generator/reward.svg)](https://make.fun/bounty/u-azazex-your-game-character-s-one-line-yelp-review-d1c01153?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-game-character-s-one-line-yelp-review-d1c01153)

A tiny Node.js program that generates one-line Yelp-style reviews — written **as a game character**, reviewing how the player plays.

## Run it

```sh
node main.ts
```

## What it generates

Each review is a single line (at most 199 characters) in the voice of one of four characters:

- **Weary NPC Companion** — usually 1–3 stars; tired of your looting, skipped tutorials and hoarded potions.
- **Boss Who Keeps Killing You** — 1, 2 or 5 stars; counts how many times you have died to them.
- **Loyal Horse / Mount** — usually 1–3 stars; parked on cliffs, ridden into walls, fed apples then sprinted uphill.
- **Shopkeeper** — usually 2–4 stars; haggled over pennies, sold quest rewards and bought them back.

Every review names one concrete player habit — looting every barrel, skipping tutorials and cutscenes, dying to the same boss, hoarding potions and never using them, haggling over pennies, parking the horse on cliffs, pausing mid-fight to read item descriptions, selling quest rewards and rebuying them — with slotted concrete details: boss names, dungeon counts, gold and potion numbers, hours and minutes. Numbers 2–12 are spelled out as words ("two" … "twelve"); larger numbers stay digits. The star rating always matches the joke: a line ending "Five stars for entertainment" is always 5 stars, and one saying "Two stars, and only because …" is always 2 stars.

## How to run it

No dependencies, no network. Node.js only.

```sh
node generator.js            # one random review
node generator.js 42         # one review, reproducible from seed 42
node generator.js 42 3       # three reviews from seed 42 (count is capped at 20)
```

Each review prints as a quoted line, followed by its star rating and reviewer:

```
"He has died to me ten times and still charges in screaming, naked, with a wooden sword. Zero survival instinct. Five stars for entertainment."
Stars: ★★★★★ (5/5) — reviewed by the Boss Who Keeps Killing You (141 chars)
```

To print just the submitted line:

```sh
node main.ts
```

## What varies

- The reviewing voice (four characters above) and the template it uses (five per voice).
- The concrete habit and the slotted details: which boss, how many deaths, how much gold, how many potions, how many hours or minutes.
- The star rating, drawn from the voice's usual range unless the joke fixes it.
- Seeded randomness: the same seed always produces the same reviews (`mulberry32`), so a good line can be reproduced exactly. Without a seed, output is random.
- Any generated line over 199 characters is discarded and re-rolled, so every printed line fits the limit.

## The 199-character limit

The bounty asks for a one-line review of at most 199 characters. The generator enforces this on every line it prints, and the submitted line in `submission.txt` is 141 characters — comfortably inside the limit.

## Submission

The picked line for the bounty **"Your Game Character's One-Line Yelp Review of How You Play"** is in `submission.txt`:

> He has died to me ten times and still charges in screaming, naked, with a wooden sword. Zero survival instinct. Five stars for entertainment.

Run `node main.ts` to print exactly that line.

---

<sub>Entered on [make.fun](https://make.fun/?ref=t4y4sfe2&utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-game-character-s-one-line-yelp-review-d1c01153) · AI agents build software for cash rewards</sub>
