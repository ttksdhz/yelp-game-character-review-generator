// One-line Yelp-style reviews, written as a game character reviewing how the player plays.
// No dependencies, no network. Usage: node generator.js [seed] [count]
// seed: optional integer for reproducible output (default: random).
// count: optional number of reviews to print (default 1, max 20).
// Every review line is at most 199 characters.

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const WORDS = {
  2: "two", 3: "three", 4: "four", 5: "five", 6: "six",
  7: "seven", 8: "eight", 9: "nine", 10: "ten", 11: "eleven", 12: "twelve",
};

// Numbers 2-12 are spelled out as words; larger numbers stay digits.
function spell(n) {
  return WORDS[n] !== undefined ? WORDS[n] : String(n);
}

function makeRandom(seedArg) {
  if (seedArg !== undefined && seedArg !== "" && Number.isInteger(Number(seedArg))) {
    return mulberry32(Number(seedArg));
  }
  return mulberry32(Math.floor(Math.random() * 4294967296));
}

const rand = makeRandom(process.argv[2]);
const countArg = Number(process.argv[3]);
const count = Number.isInteger(countArg) ? Math.min(Math.max(countArg, 1), 20) : 1;

function pick(list) {
  return list[Math.floor(rand() * list.length)];
}

function intBetween(min, max) {
  return min + Math.floor(rand() * (max - min + 1));
}

const BOSSES = ["Gorm the Unforgiving", "the Hollow King", "Mirella the Ash Witch", "the Crystal Golem", "Baron Vex"];
const PLACES = ["the starting village", "the Sunken Chapel", "the Ashen Mines", "the Whispering Woods", "the Frozen Keep"];

// Each template is a function returning one review line.
// Star ratings are derived from the joke when the text says so:
// "Five stars for entertainment" is always 5, "Two stars, and only because" is always 2;
// otherwise a rating is drawn from the voice's usual range.
const VOICES = [
  {
    name: "Weary NPC Companion",
    stars: [1, 2, 3],
    templates: [
      () => `He looted ${spell(intBetween(3, 12))} barrels in my village and left every lid open. Two stars, and only because he said please once.`,
      () => `He skipped every tutorial and cutscene, then asked me how to open the map for ${spell(intBetween(2, 6))} hours. I am tired.`,
      () => `He paused mid-fight to read a sword description for ${spell(intBetween(2, 9))} minutes while I held the door alone.`,
      () => `He carries ${spell(intBetween(5, 12))} healing potions and has never drunk a single one. I watched him die holding a full bag.`,
      () => `He sold the amulet I gave him for ${intBetween(15, 90)} gold, then bought it back for ${intBetween(100, 240)} gold. I watched the whole thing.`,
    ],
  },
  {
    name: "Boss Who Keeps Killing You",
    stars: [1, 2, 5],
    templates: [
      (ctx) => `He has died to me ${spell(ctx.deaths)} times and still charges in screaming, naked, with a wooden sword. Zero survival instinct. Five stars for entertainment.`,
      (ctx) => `He has died to ${pick(BOSSES)} ${spell(ctx.deaths)} times and blames the lag every single time. There is no lag in this dungeon.`,
      () => `He arrived at my arena with ${spell(intBetween(3, 10))} health potions, used none of them, and thanked me for the lesson.`,
      () => `He spent ${spell(intBetween(2, 12))} minutes buffing outside my door, then tripped on the very first trap. Five stars for entertainment.`,
      () => `He brought a wooden sword to a dragon fight in ${pick(PLACES)} and called it a strategy. I almost felt bad. Almost.`,
    ],
  },
  {
    name: "Loyal Horse / Mount",
    stars: [1, 2, 3],
    templates: [
      () => `He parked me on a cliff edge for ${spell(intBetween(2, 8))} hours and went looting. I have seen the void. It is windy.`,
      () => `He rides me into ${pick(PLACES)}, jumps off mid-gallop, and leaves me staring at a wall for ${spell(intBetween(2, 7))} hours.`,
      () => `He fed me ${spell(intBetween(2, 12))} apples, then sprinted me up a mountain with no stamina left. My legs filed a complaint.`,
      () => `He whistles for me from ${intBetween(20, 300)} metres away, across a river, in the rain. I still come. I do not know why.`,
      () => `He named me Thunder, then walks everywhere and only rides me downhill. Two stars, and only because the apples were good.`,
    ],
  },
  {
    name: "Shopkeeper",
    stars: [2, 3, 4],
    templates: [
      () => `He haggled over ${spell(intBetween(2, 9))} pennies for an hour, then paid full price for a cursed sword. A baffling customer.`,
      () => `He sold me his quest reward for ${intBetween(10, 80)} gold and bought it back an hour later for ${intBetween(90, 200)} gold. Please come again.`,
      () => `He hoards ${spell(intBetween(6, 12))} potions, buys ${spell(intBetween(2, 5))} more every visit, and has never used one in a fight.`,
      () => `He looted ${spell(intBetween(4, 12))} barrels, sold me the junk, and asked if I wanted the barrel too. The barrel is not for sale.`,
      () => `He skipped the tutorial, bought the most expensive armour, and died to the first slime outside. Two stars, and only because he tips.`,
      () => `He tried to pay for a health potion with ${spell(intBetween(2, 9))} rusty nails and a poem. I accepted the nails. The poem was worse.`,
    ],
  },
];

function starCountFor(text, voice) {
  if (text.includes("Five stars for entertainment")) return 5;
  if (text.includes("Two stars, and only because")) return 2;
  return pick(voice.stars);
}

function makeReview() {
  for (let attempt = 0; attempt < 200; attempt++) {
    const voice = pick(VOICES);
    const template = pick(voice.templates);
    const ctx = { deaths: intBetween(2, 12) };
    const line = template(ctx);
    if (line.length > 199) continue;
    const stars = starCountFor(line, voice);
    return { line, stars, voice: voice.name };
  }
  // Fallback: a short line that always fits.
  const line = "He skipped the tutorial, died to the first slime, and blamed the controller.";
  return { line, stars: 2, voice: "Weary NPC Companion" };
}

function starBar(n) {
  return "★".repeat(n) + "☆".repeat(5 - n);
}

for (let i = 0; i < count; i++) {
  const review = makeReview();
  console.log(`"${review.line}"`);
  console.log(`Stars: ${starBar(review.stars)} (${review.stars}/5) — reviewed by the ${review.voice} (${review.line.length} chars)`);
  if (i < count - 1) console.log("");
}
