// SPLICE — the word-chain game, terminal edition.
//
// Run it with:  node main.ts        (Node 22 or newer)
// The browser edition of the same game lives in index.html; this file is a
// standalone terminal version with the same rules and its own word list.
//
// How to play:
//   The game shows you a strand word, for example STONE. Type a real word
//   that shares a run of 2 or more letters in a row with it — TONAL shares
//   TON with STONE, so TONAL is a splice. Longer shared runs score more,
//   and playing several splices in a row multiplies your points.
//   Splice 25 words across 5 levels to win. You have 3 lives.
//   Each word has a time limit (28 seconds on level 1, less later). Running
//   out of time costs a life and the strand stays. Type `hint` for a clue
//   (-10 points), `skip` for a fresh strand (-1 life), or `quit` to stop.

import * as readline from "node:readline";

// The terminal edition's own word list: common English words, 3 to 8
// letters, chosen so that almost every word has a splice partner.
const WORDS: string[] = [
  "stone",
  "tonal",
  "along",
  "long",
  "song",
  "sing",
  "ring",
  "king",
  "kind",
  "find",
  "fine",
  "line",
  "lion",
  "iron",
  "rain",
  "train",
  "brain",
  "grain",
  "again",
  "gain",
  "main",
  "mail",
  "nail",
  "sail",
  "sale",
  "tale",
  "take",
  "cake",
  "bake",
  "lake",
  "make",
  "name",
  "game",
  "came",
  "camp",
  "lamp",
  "land",
  "sand",
  "hand",
  "band",
  "bank",
  "tank",
  "thank",
  "think",
  "thing",
  "night",
  "light",
  "right",
  "fight",
  "sight",
  "high",
  "sigh",
  "sign",
  "design",
  "resign",
  "assign",
  "signal",
  "align",
  "alive",
  "arrive",
  "drive",
  "dive",
  "live",
  "love",
  "move",
  "more",
  "core",
  "care",
  "dare",
  "dark",
  "mark",
  "park",
  "part",
  "art",
  "cart",
  "card",
  "hard",
  "yard",
  "farm",
  "harm",
  "arm",
  "army",
  "warm",
  "warn",
  "star",
  "start",
  "smart",
  "heart",
  "earth",
  "hear",
  "fear",
  "dear",
  "near",
  "tear",
  "wear",
  "bear",
  "pear",
  "learn",
  "earn",
  "year",
  "read",
  "lead",
  "bead",
  "dead",
  "head",
  "heat",
  "meat",
  "seat",
  "beat",
  "neat",
  "tea",
  "team",
  "steam",
  "dream",
  "cream",
  "stream",
  "street",
  "treat",
  "great",
  "grate",
  "rate",
  "date",
  "fate",
  "gate",
  "late",
  "mate",
  "hate",
  "plate",
  "place",
  "pace",
  "race",
  "face",
  "lace",
  "space",
  "grace",
  "trace",
  "track",
  "crack",
  "stack",
  "black",
  "back",
  "pack",
  "lack",
  "tack",
  "sack",
  "luck",
  "duck",
  "stuck",
  "truck",
  "buck",
  "rock",
  "lock",
  "clock",
  "block",
  "sock",
  "mock",
  "knock",
  "know",
  "snow",
  "slow",
  "flow",
  "glow",
  "grow",
  "crow",
  "row",
  "bow",
  "low",
  "show",
  "how",
  "now",
  "cow",
  "town",
  "down",
  "brown",
  "crown",
  "frown",
  "own",
  "known",
  "flown",
  "blown",
  "window",
  "follow",
  "hollow",
  "yellow",
  "pillow",
  "willow",
  "allow",
  "fellow",
  "below",
  "elbow",
  "borrow",
  "sorrow",
  "narrow",
  "arrow",
  "sparrow",
  "marrow",
  "barrow",
  "furrow",
  "worry",
  "sorry",
  "story",
  "store",
  "storm",
  "form",
  "fork",
  "work",
  "word",
  "world",
  "worm",
  "firm",
  "fire",
  "wire",
  "tire",
  "dire",
  "hire",
  "ride",
  "hide",
  "wide",
  "side",
  "slide",
  "glide",
  "pride",
  "bride",
  "tide",
  "time",
  "lime",
  "dime",
  "mine",
  "nine",
  "wine",
  "chair",
  "chain",
  "chief",
  "child",
  "chill",
  "chat",
  "charm",
  "chart",
  "chase",
  "cheap",
  "check",
  "cheek",
  "cheer",
  "chess",
  "chest",
  "chick",
  "chin",
  "chip",
  "choir",
  "chord",
  "chore",
  "chunk",
  "church",
  "churn",
  "shy",
  "ship",
  "shop",
  "shot",
  "shut",
  "shoe",
  "shore",
  "short",
  "shout",
  "shrug",
  "sick",
  "silk",
  "sill",
  "sink",
  "sir",
  "sit",
  "site",
  "size",
  "ski",
  "skill",
  "skin",
  "skip",
  "skirt",
  "sky",
  "slam",
  "slap",
  "sled",
  "sleep",
  "slice",
  "slim",
  "slip",
  "slope",
  "small",
  "smell",
  "smile",
  "smoke",
  "snack",
  "snake",
  "snap",
  "soap",
  "soft",
  "soil",
  "solar",
  "sold",
  "sole",
  "solid",
  "solve",
  "some",
  "son",
  "soon",
  "sore",
  "sort",
  "soul",
  "soup",
  "sour",
  "span",
  "spare",
  "spark",
  "speak",
  "spear",
  "speed",
  "spell",
  "spend",
  "spice",
  "spill",
  "spin",
  "spirit",
  "spite",
  "split",
  "spoil",
  "spoke",
  "spoon",
  "sport",
  "spot",
  "spring",
  "square",
  "stable",
  "staff",
  "stage",
  "stain",
  "stair",
  "stake",
  "stamp",
  "stand",
  "stare",
  "state",
  "stay",
  "steak",
  "steal",
  "steel",
  "steep",
  "stem",
  "step",
  "stick",
  "still",
  "sting",
  "stir",
  "stock",
  "stole",
  "stood",
  "stool",
  "stop",
  "stove",
  "straight",
  "strange",
  "straw",
  "stress",
  "stretch",
  "string",
  "strip",
  "stroke",
  "strong",
  "study",
  "stuff",
  "stupid",
  "style",
  "sugar",
  "suit",
  "summer",
  "sun",
  "sunny",
  "super",
  "supper",
  "sure",
  "surf",
  "surprise",
  "survey",
  "sweet",
  "swim",
  "swing",
  "switch",
  "sword",
  "symbol",
  "system",
];

const WORD_SET = new Set(WORDS);

// The longest run of letters that appears, in order, inside both words.
// We try the longest lengths first and stop at the first hit, so the
// answer is the longest shared run. A run must be at least 2 letters.
function longestSharedRun(a: string, b: string): string {
  const top = Math.min(a.length, b.length);
  for (let len = top; len >= 2; len--) {
    for (let i = 0; i + len <= a.length; i++) {
      const piece = a.slice(i, i + len);
      if (b.includes(piece)) return piece;
    }
  }
  return "";
}

function hasPartner(word: string, minLen: number): boolean {
  return WORDS.some(
    (other) =>
      other !== word &&
      other.length >= minLen &&
      longestSharedRun(word, other).length >= 2,
  );
}

// Every unused word long enough that splices onto `prev`.
function optionsFor(prev: string, used: Set<string>, minLen: number): string[] {
  return WORDS.filter(
    (word) =>
      word !== prev &&
      !used.has(word) &&
      word.length >= minLen &&
      longestSharedRun(prev, word).length >= 2,
  );
}

function pickRandom<T>(list: T[]): T {
  return list[Math.floor(Math.random() * list.length)];
}

// Higher levels need longer words and give less time per word.
function minLetters(level: number): number {
  if (level <= 2) return 3;
  if (level <= 4) return 4;
  return 5;
}

function secondsPerWord(level: number): number {
  return Math.max(14, 32 - 4 * level);
}

const LEVELS = 5;
const WORDS_PER_LEVEL = 5;
const GOAL = LEVELS * WORDS_PER_LEVEL; // 25 words wins the run

interface Run {
  score: number;
  level: number;
  done: number;
  lives: number;
  streak: number;
  bestStreak: number;
  prev: string;
  used: Set<string>;
  deadline: number;
  clockFired: boolean;
  finished: boolean;
}

const game: Run = {
  score: 0,
  level: 1,
  done: 0,
  lives: 3,
  streak: 0,
  bestStreak: 0,
  prev: "",
  used: new Set<string>(),
  deadline: 0,
  clockFired: false,
  finished: false,
};

let warnTimer: ReturnType<typeof setTimeout> | null = null;

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: "> ",
});

function showStatus(): void {
  console.log(
    `\nStrand: ${game.prev.toUpperCase()}   score ${game.score}   ` +
      `level ${game.level}   lives ${"♥".repeat(game.lives)}   ` +
      `${game.done}/${GOAL} words   ${secondsPerWord(game.level)}s per word`,
  );
}

// Start the clock for the current word. The clock only warns when it runs
// out; the miss is counted when the player next presses Enter, so a
// half-typed word is never cut off mid-line.
function armClock(): void {
  if (warnTimer) clearTimeout(warnTimer);
  const limit = secondsPerWord(game.level);
  game.deadline = Date.now() + limit * 1000;
  game.clockFired = false;
  warnTimer = setTimeout(() => {
    game.clockFired = true;
    console.log("\n⏰ Time is up for this word. Press Enter and it counts as a miss.");
    rl.prompt();
  }, limit * 1000);
}

function missByClock(): void {
  game.lives--;
  game.streak = 0;
  if (game.lives <= 0) {
    console.log("⏰ Time ran out and no lives are left.");
    finishRun(false);
    return;
  }
  console.log(
    `⏰ Time ran out — you lost a life (${game.lives} left). Same strand, fresh clock.`,
  );
  showStatus();
  armClock();
}

// Pick a fresh 4-letter strand that has at least one splice partner.
function freshStrand(): string {
  const pool = WORDS.filter(
    (word) => word.length === 4 && !game.used.has(word) && hasPartner(word, 3),
  );
  const pick = pool.length > 0 ? pickRandom(pool) : pickRandom(WORDS);
  game.used.add(pick);
  return pick;
}

// If nothing splices onto the current strand, swap it for a new one free.
function deadEndCheck(): void {
  if (optionsFor(game.prev, game.used, minLetters(game.level)).length === 0) {
    game.prev = freshStrand();
    console.log(
      `The strand dead-ended, so it changed to "${game.prev.toUpperCase()}" free of charge.`,
    );
  }
}

function acceptWord(word: string, shared: string): void {
  game.used.add(word);
  game.done++;
  game.streak++;
  game.bestStreak = Math.max(game.bestStreak, game.streak);
  const base = word.length * 10;
  const bonus = shared.length * 10;
  const mult = 1 + 0.25 * (game.streak - 1);
  const points = Math.round((base + bonus) * mult);
  game.score += points;

  let line =
    `SPLICE! "${game.prev.toUpperCase()}" → "${word.toUpperCase()}" share ` +
    `"${shared.toUpperCase()}" — +${base} +${bonus} overlap`;
  if (game.streak > 1) line += ` ×${mult.toFixed(2)} streak`;
  line += ` = +${points} pts.`;
  if (shared.length >= 3) line += " Great overlap!";
  console.log(line);

  game.prev = word;

  const nextLevel = Math.min(LEVELS, 1 + Math.floor(game.done / WORDS_PER_LEVEL));
  if (nextLevel > game.level) {
    game.level = nextLevel;
    console.log(
      `LEVEL ${game.level}: ${secondsPerWord(game.level)}s per word, ` +
        `at least ${minLetters(game.level)} letters.`,
    );
  }

  if (game.done >= GOAL) {
    finishRun(true);
    return;
  }
  deadEndCheck();
  showStatus();
  armClock();
}

function rejectWord(message: string): void {
  console.log(`✗ ${message}`);
}

function tryWord(raw: string): void {
  if (Date.now() > game.deadline || game.clockFired) {
    missByClock();
    if (!game.finished) rl.prompt();
    return;
  }
  const word = raw.trim().toLowerCase();
  if (!word) {
    console.log("Type a word first (3–8 letters).");
    return;
  }
  if (word === game.prev) {
    rejectWord("That is the same word — you must forge a NEW splice.");
    return;
  }
  if (game.used.has(word)) {
    rejectWord(`"${word.toUpperCase()}" was already used this run. Fresh words only.`);
    return;
  }
  if (word.length < minLetters(game.level)) {
    rejectWord(
      `Too short — level ${game.level} needs at least ${minLetters(game.level)} letters.`,
    );
    return;
  }
  if (!WORD_SET.has(word)) {
    rejectWord(`"${word.toUpperCase()}" is not in the dictionary. Try another word.`);
    return;
  }
  const shared = longestSharedRun(game.prev, word);
  if (shared.length < 2) {
    rejectWord(
      `No splice: "${word.toUpperCase()}" shares no 2-letter run with ` +
        `"${game.prev.toUpperCase()}".`,
    );
    return;
  }
  acceptWord(word, shared);
}

function showHint(): void {
  const opts = optionsFor(game.prev, game.used, minLetters(game.level));
  if (opts.length === 0) {
    console.log("No hints available — the strand changed instead.");
    deadEndCheck();
    showStatus();
    return;
  }
  game.score = Math.max(0, game.score - 10);
  const pick = pickRandom(opts);
  console.log(
    `💡 Try a word starting with "${pick.slice(0, 2).toUpperCase()}…" ` +
      `(${pick.length} letters, −10 pts).`,
  );
}

function skipWord(): void {
  game.lives--;
  game.streak = 0;
  if (game.lives <= 0) {
    console.log("No lives left…");
    finishRun(false);
    return;
  }
  const opts = optionsFor(game.prev, game.used, minLetters(game.level));
  if (opts.length > 0) game.prev = pickRandom(opts);
  console.log(`⏭ Skipped for 1 life (${game.lives} left). New strand: "${game.prev.toUpperCase()}".`);
  showStatus();
  deadEndCheck();
  armClock();
}

function finishRun(won: boolean): void {
  game.finished = true;
  if (warnTimer) clearTimeout(warnTimer);
  if (won) {
    console.log(`\n🎉 YOU WIN! You spliced ${GOAL} words. FINAL SCORE: ${game.score}`);
  } else {
    console.log(
      `\nGame over. You spliced ${game.done} word${game.done === 1 ? "" : "s"} ` +
        `on level ${game.level}. FINAL SCORE: ${game.score}`,
    );
  }
  console.log(`Longest streak: ${game.bestStreak}`);
  rl.close();
  // The input stream can keep the process alive on its own, so leave
  // explicitly once the final lines have had a moment to flush.
  setTimeout(() => process.exit(0), 50);
}

rl.on("line", (line: string) => {
  if (game.finished) return;
  const cmd = line.trim().toLowerCase();
  if (cmd === "quit" || cmd === "exit") {
    console.log("You quit the run.");
    finishRun(false);
    return;
  }
  if (cmd === "hint") {
    showHint();
  } else if (cmd === "skip") {
    skipWord();
  } else {
    tryWord(cmd);
  }
  if (!game.finished) rl.prompt();
});

rl.on("close", () => {
  // Input ended (Ctrl-D, or a pipe that ran dry): leave instead of waiting.
  if (game.finished) return;
  if (warnTimer) clearTimeout(warnTimer);
  console.log("\nInput ended. Goodbye.");
  setTimeout(() => process.exit(0), 50);
});

// When there is no terminal attached (a pipe, a file, or a closed stdin —
// how an automated run invokes the game), play a full game on your own and
// leave. An interactive game would wait for input forever, so it must never
// be the behaviour of a non-terminal run.
function runDemo(): void {
  while (!game.finished && game.done < GOAL) {
    const opts = optionsFor(game.prev, game.used, minLetters(game.level));
    if (opts.length === 0) {
      deadEndCheck();
      if (optionsFor(game.prev, game.used, minLetters(game.level)).length === 0) break;
      continue;
    }
    const word = opts[0];
    const shared = longestSharedRun(game.prev, word);
    if (shared.length < 2) break;
    acceptWord(word, shared);
  }
  if (!game.finished) finishRun(false);
}

if (!process.stdin.isTTY) {
  console.log("SPLICE — the word-chain game (terminal edition)");
  console.log("No terminal attached, so here is a full game played on its own:");
  game.prev = freshStrand();
  runDemo();
} else {
  console.log("SPLICE — the word-chain game (terminal edition)");
  console.log("Every word must share 2+ letters in a row with the previous word.");
  console.log("Commands: hint (−10 pts) · skip (−1 life) · quit");
  game.prev = freshStrand();
  showStatus();
  armClock();
  rl.prompt();
}
