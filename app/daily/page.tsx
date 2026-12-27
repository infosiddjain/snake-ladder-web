import type { Metadata } from "next";
import DailyClimb from "@/components/DailyClimb";

export const metadata: Metadata = {
  title: "Daily Climb: a New Snakes & Ladders Puzzle Every Day",
  description:
    "A solo Snakes & Ladders puzzle that changes every day. See two dice, play one, and reach 100 in as few moves as you can. Free, no sign-up.",
  alternates: { canonical: "/daily" },
};

export default function DailyPage() {
  return <DailyClimb />;
}
