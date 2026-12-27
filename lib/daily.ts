import { FINAL_SQUARE, getMovePath } from "./game";

/**
 * Daily Climb: a solo race to 100. Every turn shows two dice and you play one
 * of them. The dice depend only on the date, so everyone gets the same puzzle.
 *
 * Mirrors snake-app/src/utils/daily.ts: change both or neither, or the app and
 * the website will show different puzzles for the same day.
 */

export interface DailyResult {
  moves: number;
  stars: 1 | 2 | 3;
}

export interface DailyRecord {
  /** Days in a row, counted up to `lastDay`. */
  streak: number;
  bestStreak: number;
  /** Last day number that was finished. */
  lastDay: number | null;
  /** The last week of results, by day number. */
  results: Record<number, DailyResult>;
}

const DAY_MS = 86400000;
const FIRST_DAY = Date.UTC(2026, 0, 1);
const HISTORY_DAYS = 7;
const TWO_STAR_MARGIN = 3;
const DICE_FACES = 6;

export const EMPTY_RECORD: DailyRecord = {
  streak: 0,
  bestStreak: 0,
  lastDay: null,
  results: {},
};

/** Counts local calendar days, so a new puzzle starts at local midnight. */
export const getDayNumber = (date: Date = new Date()): number =>
  Math.round((Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) - FIRST_DAY) / DAY_MS) + 1;

/** Weekday of a day number, 0 = Sunday. */
export const getWeekday = (day: number): number =>
  new Date(FIRST_DAY + (day - 1) * DAY_MS).getUTCDay();

/** Integer hash with 32-bit maths, identical in every JS engine. */
const hash = (day: number, turn: number): number => {
  let h = Math.imul(day, 0x9e3779b1) ^ Math.imul(turn + 1, 0x85ebca6b);
  h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d);
  h = Math.imul(h ^ (h >>> 12), 0x297a2d39);
  return (h ^ (h >>> 15)) >>> 0;
};

/** The two dice of a turn. They always differ, so there is always a choice. */
export const getDicePair = (day: number, turn: number): [number, number] => {
  const h = hash(day, turn);
  const first = h % DICE_FACES;
  const gap = 1 + (Math.floor(h / DICE_FACES) % (DICE_FACES - 1));
  return [first + 1, ((first + gap) % DICE_FACES) + 1];
};

/** Where a die takes you. Overshooting 100 leaves you in place. */
export const playDie = (position: number, die: number): number => {
  const { steps, jumpTo } = getMovePath(position, die);
  return jumpTo ?? steps[steps.length - 1] ?? position;
};

/** Fewest turns in which the day's puzzle can be finished. */
export const getBestPossible = (day: number): number => {
  let reachable = new Set([0]);
  for (let turn = 0; ; turn++) {
    const next = new Set<number>();
    for (const position of reachable) {
      for (const die of getDicePair(day, turn)) {
        next.add(playDie(position, die));
      }
    }
    if (next.has(FINAL_SQUARE)) {
      return turn + 1;
    }
    reachable = next;
  }
};

export const getStars = (moves: number, best: number): 1 | 2 | 3 => {
  if (moves <= best) {
    return 3;
  }
  return moves <= best + TWO_STAR_MARGIN ? 2 : 1;
};

/** The streak still counts today if yesterday was played. */
export const getStreak = (record: DailyRecord, today: number): number =>
  record.lastDay !== null && record.lastDay >= today - 1 ? record.streak : 0;

export const addResult = (record: DailyRecord, day: number, result: DailyResult): DailyRecord => {
  const previous = record.results[day];
  const results = { ...record.results };
  if (!previous || result.moves < previous.moves) {
    results[day] = result;
  }
  Object.keys(results).forEach((key) => {
    if (+key <= day - HISTORY_DAYS) {
      delete results[+key];
    }
  });
  // A replay, or a clock set back, must not touch the streak.
  if (record.lastDay !== null && day <= record.lastDay) {
    return { ...record, results };
  }
  const streak = record.lastDay === day - 1 ? record.streak + 1 : 1;
  return { streak, bestStreak: Math.max(record.bestStreak, streak), lastDay: day, results };
};
