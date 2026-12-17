import type { Metadata } from "next";
import { APP_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "The story behind Snakepad, a Snakes & Ladders game crafted for seamless play across phone and browser.",
  alternates: { canonical: "/about" },
};

const HIGHLIGHTS = [
  {
    title: "Cross-Platform Play",
    text: "Create a room on your phone and have friends join instantly from any web browser — moves sync in real time.",
  },
  {
    title: "Private & Distraction-Free",
    text: "No sign-ups, no ads, and no tracking. Open a board and start rolling in seconds.",
  },
];

export default function AboutPage() {
  return (
    <div className="panel panel-wide">
      <div className="panel-head">
        <span className="section-kicker">Our Story</span>
        <h1>About Us</h1>
        <p className="muted">
          A refined take on the classic Snakes &amp; Ladders board game for browser and mobile.
        </p>
      </div>
      <div className="card">
        <h3>Why We Built {APP_NAME}</h3>
        <p>
          {APP_NAME} brings the timeless family board game to your phone and browser with a calm,
          tactile finish. We wanted an experience that feels like gathering around a hand-crafted
          board: clear turns, smooth animations, and effortless live rooms for friends anywhere.
        </p>
      </div>
      <div className="responsive-grid">
        {HIGHLIGHTS.map((item) => (
          <div key={item.title} className="card">
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
