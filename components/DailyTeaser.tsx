"use client";

import Link from "next/link";
import { getStreak } from "@/lib/daily";
import { useDailyRecord, useToday } from "@/lib/dailyStore";
import { FlameIcon, Stars } from "./Icons";
import WeekStrip from "./WeekStrip";

/** Today's Daily Climb on the home page, with the visitor's own progress. */
export default function DailyTeaser() {
  const record = useDailyRecord();
  const today = useToday();
  const result = today === null ? undefined : record.results[today];
  const streak = today === null ? 0 : getStreak(record, today);

  return (
    <section className="card daily-teaser" aria-labelledby="daily-heading">
      <div className="daily-teaser-copy">
        <h2 id="daily-heading">Daily Climb</h2>
        <p>
          {result
            ? `Done in ${result.moves} moves. New dice at midnight.`
            : "One board, two dice a turn, you play one. Everyone gets the same dice, so see how close you come to the best possible climb."}
        </p>
        {streak > 0 && (
          <p className="daily-streak">
            <FlameIcon /> {streak}-day streak{result ? "" : ", play today to keep it"}
          </p>
        )}
      </div>
      <div className="daily-teaser-side">
        {today !== null && <WeekStrip record={record} today={today} />}
        {result && <Stars stars={result.stars} />}
        <Link href="/daily" className="btn btn-primary">
          {result ? "Play again" : "Play today’s climb"}
        </Link>
      </div>
    </section>
  );
}
