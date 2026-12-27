import { DailyRecord, getWeekday } from "@/lib/daily";
import { CheckIcon } from "./Icons";

const LETTERS = ["S", "M", "T", "W", "T", "F", "S"];
const DAYS = 7;

/** The last seven days of the Daily Climb, today on the right. */
export default function WeekStrip({ record, today }: { record: DailyRecord; today: number }) {
  const days = Array.from({ length: DAYS }, (_, i) => today - DAYS + 1 + i);
  const played = days.filter((day) => record.results[day]).length;
  return (
    <div className="week" role="img" aria-label={`Finished on ${played} of the last 7 days`}>
      {days.map((day) => (
        <span key={day} className={`week-day ${day === today ? "today" : ""}`}>
          <span className={`week-dot ${record.results[day] ? "done" : ""}`}>
            {record.results[day] && <CheckIcon />}
          </span>
          {LETTERS[getWeekday(day)]}
        </span>
      ))}
    </div>
  );
}
