# Game Character's Yelp Review Generator

A tiny Node.js program that generates one-line Yelp-style reviews **written as your
game character, reviewing how you play**. Every line is original, written for
this generator.

## How to run

```bash
node generator.js            # one random review
node generator.js 42         # reproducible review for seed 42
node generator.js 42 5       # five reviews for seed 42
```

No dependencies, no network. Works with any modern Node.js.

## Entrypoint

`node main.ts` prints the submitted one-line review from `submission.txt`
(the exact line entered for the bounty), and nothing else.

## What it varies

- **Voice** (4): a weary NPC companion, a boss who keeps killing you, a loyal
  horse/mount, a shopkeeper.
- **Play habits**: looting every barrel, skipping tutorials and cutscenes,
  dying to the same boss, hoarding potions and never using them, haggling over
  pennies, parking the horse on cliffs.
- **Concrete details**: boss names, dungeon counts, gold and potion numbers —
  all slotted into combinatorial templates with a seeded random generator
  (mulberry32), so output is genuinely varied, not a fixed list.

Each review is one line of **at most 199 characters**, plus a 1–5 star rating
(the rating always matches the joke — e.g. the boss's "Five stars for
entertainment" line is always 5 stars).

## Submission

`submission.txt` holds the single best line picked for the bounty
("Your Game Character's One-Line Yelp Review of How You Play"), with its star
rating and exact character count.
