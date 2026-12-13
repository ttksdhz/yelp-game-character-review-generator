#!/usr/bin/env node
// One-line Yelp-style reviews, written AS your game character, reviewing how you play.
// Usage: node generator.js [seed] [count]
//   seed  - optional integer for reproducible output (default: random)
//   count - how many reviews to print (default 1, max 20)
// Each output is one witty line (max 199 chars) plus a 1-5 star rating.
// All text below is original, written for this generator.
'use strict';

function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const seedArg = Number(process.argv[2]);
const seed = Number.isFinite(seedArg) && seedArg !== 0 ? seedArg : (Date.now() % 2147483647);
const count = Math.max(1, Math.min(20, Number(process.argv[3]) || 1));
const rnd = mulberry32(seed);
const pick = (arr) => arr[Math.floor(rnd() * arr.length)];
const num = (a, b) => a + Math.floor(rnd() * (b - a + 1));

const BOSSES = ['the Rat King', 'Baron von Lag', 'the tutorial boss', 'Greg the Unkillable', 'a level-2 slime', 'the final boss', 'a very angry goose'];
const DUNGEONS = ['12 dungeons', '40 dungeons', 'three whole dungeons', 'every dungeon so far', 'nine dungeons and a sewer'];
const GOLD = ['3', '17', '50', '200', 'a single'];
const POTIONS = ['47', '99', '23', 'a full 60'];

// Small counts read as words ("ten times"), larger ones stay digits.
const WORDS = ['two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
const wordOrNum = (n) => (n >= 2 && n <= 12 ? WORDS[n - 2] : String(n));

const VOICES = [
  {
    name: 'Weary NPC Companion',
    stars: [1, 2, 2, 3],
    templates: [
      'Followed this hero through {D}. He loots every barrel, skips the tutorial, and still asks me where the exit is.',
      'He hoards {P} potions and has never drunk one. I watched him die to {B} while carrying a full inventory of healing.',
      'He sprints past every cutscene, then asks me what the plot is. I am a companion, not a recap service.',
      'He sells every quest reward for {G} gold, then complains the next boss is too hard. I carry his spare swords. All six.',
      'He talks to every villager twice, buys nothing, and leaves. I have stood in this square for {N} hours waiting for him to move on.'
    ]
  },
  {
    name: 'Boss Who Keeps Killing You',
    stars: [1, 2, 5],
    templates: [
      'He has died to me {N} times and still charges in screaming, naked, with a wooden sword. Zero survival instinct. Five stars for entertainment.',
      'He skips my entire boss intro, walks straight into my lava trap, and blames the controller. I barely have to try anymore.',
      'He spent {N} minutes looting barrels outside my lair, then fought me with an empty stamina bar. I almost felt bad. Almost.',
      'He brings {P} potions to our fight and uses none of them. I have killed him {M} times and he keeps coming back for more.',
      'He pauses mid-fight to read item descriptions. I wait politely. Then I eat him. Again.'
    ]
  },
  {
    name: 'Loyal Horse / Mount',
    stars: [1, 2, 3],
    templates: [
      'As his horse, I have been ridden into {N} walls, {M} cliffs, and one very confused merchant. He has never once said sorry.',
      'He gallops everywhere, even to the shop next door, then wonders why I am tired. I am a horse, not a taxi with infinite stamina.',
      'He parks me on a cliff edge mid-cutscene and forgets I exist. I have seen things. Mostly the ground, from very high up.',
      'He feeds me {N} apples, then immediately rides me off a waterfall. Ten out of ten for enthusiasm, zero for directions.',
      'He whistles for me from three villages away and expects me to teleport. I walk. Slowly. Out of spite.'
    ]
  },
  {
    name: 'Shopkeeper',
    stars: [2, 2, 3, 4],
    templates: [
      'He sells me every rusty sword he finds, buys it back an hour later for double, and calls it investing. I love him. My shop does not.',
      'He haggles over {G} gold for ten minutes, then spends {H} gold on a hat for his horse. Priorities: unmatched.',
      'He loots my own barrels while I am standing right here. In my shop. Then asks for a discount. Two stars, and only because he pays in cash.',
      'He has bought {P} health potions from me and used exactly zero. At this point I am his savings account with extra steps.',
      'He asks if I have anything stronger, buys the cheapest dagger, and dies to {B} within the hour. Every single day.'
    ]
  }
];

function fill(template) {
  return template
    .replaceAll('{D}', pick(DUNGEONS))
    .replaceAll('{B}', pick(BOSSES))
    .replaceAll('{G}', pick(GOLD))
    .replaceAll('{H}', String(num(80, 900)))
    .replaceAll('{P}', pick(POTIONS))
    .replaceAll('{N}', wordOrNum(num(2, 47)))
    .replaceAll('{M}', wordOrNum(num(2, 19)));
}

function makeReview() {
  for (let attempt = 0; attempt < 60; attempt++) {
    const voice = pick(VOICES);
    const line = fill(pick(voice.templates));
    if (line.length <= 199) {
      let stars = pick(voice.stars);
      if (line.includes('Five stars for entertainment')) stars = 5;
      if (line.includes('Two stars, and only because')) stars = 2;
      return { line, stars, voice: voice.name };
    }
  }
  throw new Error('Could not generate a line under 199 chars');
}

for (let i = 0; i < count; i++) {
  const r = makeReview();
  console.log(`"${r.line}"`);
  console.log(`Stars: ${'★'.repeat(r.stars)}${'☆'.repeat(5 - r.stars)} (${r.stars}/5) — reviewed by the ${r.voice} (${r.line.length} chars)`);
  if (i < count - 1) console.log('');
}
