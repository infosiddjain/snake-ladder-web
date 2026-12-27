"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { playEffect } from "@/lib/audio";
import { getBestPossible, getDicePair, getStars, getStreak, playDie } from "@/lib/daily";
import { saveResult, useDailyRecord, useToday } from "@/lib/dailyStore";
import { FINAL_SQUARE, getMovePath, SLIDE_MS, SLIDE_PAUSE_MS, STEP_MS } from "@/lib/game";
import { APP_NAME, SITE_URL } from "@/lib/site";
import Board from "./Board";
import Dice from "./Dice";
import { Stars } from "./Icons";
import WeekStrip from "./WeekStrip";

const START_NOTE = "Pick one of the two dice";
const OVERSHOOT_MS = 900;
const COLOR = "#ef4444";

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

function Climb({ day }: { day: number }) {
  const record = useDailyRecord();
  const [best] = useState(() => getBestPossible(day));
  const [moves, setMoves] = useState(0);
  // Where the token is drawn, square by square while it moves.
  const [position, setPosition] = useState(0);
  const [moving, setMoving] = useState(false);
  const [message, setMessage] = useState(START_NOTE);
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) {
        clearTimeout(timer.current);
      }
    },
    [],
  );

  const finished = position === FINAL_SQUARE && !moving;
  const stars = getStars(moves, best);

  const play = (die: number) => {
    if (moving || finished) {
      return;
    }
    setMoving(true);
    playEffect("dice");
    const { steps, jumpTo } = getMovePath(position, die);
    const final = playDie(position, die);
    const sequence: [number, () => void][] = steps.map((square, i) => [
      i === 0 ? 0 : STEP_MS,
      () => {
        playEffect("step");
        setPosition(square);
      },
    ]);
    if (jumpTo !== null) {
      const climb = jumpTo > position + die;
      sequence.push([
        STEP_MS + SLIDE_PAUSE_MS,
        () => {
          playEffect(climb ? "step" : "snake");
          setMessage(climb ? "Ladder!" : "Snake bite!");
          setPosition(jumpTo);
        },
      ]);
    }
    setMessage(
      steps.length > 0
        ? `You played ${die}…`
        : `Too far! You need exactly ${FINAL_SQUARE - position}.`,
    );
    const lastWait = steps.length === 0 ? OVERSHOOT_MS : STEP_MS;
    sequence.push([
      jumpTo === null ? lastWait : SLIDE_MS,
      () => {
        setMoving(false);
        setMoves(moves + 1);
        setMessage(final === FINAL_SQUARE ? "You reached 100!" : `You are on ${final}.`);
        if (final === FINAL_SQUARE) {
          saveResult(day, { moves: moves + 1, stars: getStars(moves + 1, best) });
        }
      },
    ]);
    const run = (index: number) => {
      if (index < sequence.length) {
        const [wait, step] = sequence[index];
        timer.current = setTimeout(() => {
          step();
          run(index + 1);
        }, wait);
      }
    };
    run(0);
  };

  const restart = () => {
    setMoves(0);
    setPosition(0);
    setMessage(START_NOTE);
  };

  const share = async () => {
    const text = `${APP_NAME} Daily Climb #${day}: I reached 100 in ${plural(moves, "move")} (best possible: ${best}). Can you beat that?\n${SITE_URL}/daily`;
    try {
      if (navigator.share) {
        await navigator.share({ text });
      } else {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }
    } catch {
      // Share sheet closed, or the clipboard is blocked.
    }
  };

  const nextPair = getDicePair(day, moves + 1);

  return (
    <div className="game">
      <h1 className="daily-title">Daily Climb #{day}</h1>
      <ul className="chips">
        <li className="chip">
          Moves <b>{moves}</b>
        </li>
        <li className="chip">
          Best possible <b>{best}</b>
        </li>
        <li className="chip">
          Day streak <b>{getStreak(record, day)}</b>
        </li>
      </ul>
      <Board players={[{ id: 0, name: "You", color: COLOR, position }]} />
      <p className="message" aria-live="polite">
        {message}
      </p>
      {!finished && (
        <div className="dice-area">
          <div className="dice-pair">
            {getDicePair(day, moves).map((die) => (
              <Dice
                key={die}
                value={die}
                color="#E2B3A7"
                rolling={false}
                disabled={moving}
                label={`Move ${die}`}
                onPress={() => play(die)}
              />
            ))}
          </div>
          <p className="muted">
            Next turn: {nextPair[0]} or {nextPair[1]}
          </p>
        </div>
      )}
      {finished && (
        <div className="overlay" role="dialog" aria-modal="true" aria-label="Daily Climb result">
          <div className="card result-card">
            <Stars stars={stars} />
            <h2>{stars === 3 ? "Perfect climb!" : "You reached 100!"}</h2>
            <p>
              {plural(moves, "move")} · best possible {best}
            </p>
            <WeekStrip record={record} today={day} />
            <p>{plural(getStreak(record, day), "day")} in a row. New dice at midnight.</p>
            <button type="button" className="btn btn-primary" onClick={share}>
              {copied ? "Copied!" : "Share result"}
            </button>
            {stars < 3 && (
              <button type="button" className="btn btn-outline" onClick={restart}>
                Try for fewer moves
              </button>
            )}
            <Link href="/" className="link">
              Back to home
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default function DailyClimb() {
  const today = useToday();
  // Keep the puzzle that was opened, even if midnight passes while playing.
  const [opened, setOpened] = useState<number | null>(null);
  if (today !== null && opened === null) {
    setOpened(today);
  }
  return opened === null ? (
    <p className="muted center daily-loading">Setting up today’s board…</p>
  ) : (
    <Climb day={opened} />
  );
}
