import Image from "next/image";
import Link from "next/link";
import BackendStatus from "@/components/BackendStatus";
import DailyTeaser from "@/components/DailyTeaser";
import { PlayStoreIcon } from "@/components/Icons";
import { APP_NAME, APP_TAGLINE, PLAY_STORE_URL } from "@/lib/site";

const STEPS = [
  {
    title: "Create a room",
    text: "Enter your player name and open a private room with a unique 6-letter code in one tap.",
  },
  {
    title: "Invite friends",
    text: "Share the code with up to three friends — they can join right from any browser or the Snakepad app.",
  },
  {
    title: "Roll & race to 100",
    text: "Watch every roll, ladder climb, and snake slide sync live across all screens in real time.",
  },
];

const ARENA_STATS = [
  { label: "Players", value: "2–4" },
  { label: "Board", value: "100 Squares" },
  { label: "Modes", value: "Online & App" },
];

const FAQ = [
  {
    q: "Is this the same as Saap Sidi?",
    a: "Yes. Saap Sidi (also written Saanp Seedhi) is the Hindi name for Snakes & Ladders, and the rules are the same.",
  },
  {
    q: "How does the Daily Climb work?",
    a: "You see two dice each turn and play one of them. The dice are the same for everyone that day, so the challenge is to reach 100 in the fewest moves. A new one starts at midnight.",
  },
  {
    q: "How many players can join an online room?",
    a: "Two to four players per room. Friends can join from any web browser or the Snakepad mobile app.",
  },
  {
    q: "Do I need an account or download to play?",
    a: "No. Online rooms run right in your browser with zero sign-up or ads. The Snakepad app also supports offline play.",
  },
  {
    q: "What happens if someone disconnects?",
    a: "Their turns are skipped until they rejoin with the same room code and player name.",
  },
];

const RULES = [
  "Land at the foot of a ladder to climb straight up.",
  "Land on a snake’s head and slide down to its tail.",
  "Roll a six to earn a bonus roll and keep moving.",
  "Land exactly on square 100 to claim the crown.",
];

export default function Home() {
  return (
    <div className="page">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">{APP_TAGLINE}</p>
          <h1>{APP_NAME}</h1>
          <p className="lead">
            Solve a new climb every day, or open a private room, share the 6-letter code and play
            live with friends on the web and in the app. Free, with no ads and no sign-up.
          </p>
          <div className="hero-actions">
            <Link href="/play" className="btn btn-primary">
              Play Online
            </Link>
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              <PlayStoreIcon />
              Google Play App
            </a>
            <a href="#how" className="btn btn-outline">
              How it works
            </a>
          </div>
          <BackendStatus />
        </div>

        <div className="card hero-showcase">
          <div className="hero-emblem">
            <Image src="/logo.svg" alt={`${APP_NAME} logo`} width={132} height={132} className="hero-logo" priority />
          </div>
          <div className="hero-stats">
            {ARENA_STATS.map((stat) => (
              <div key={stat.label} className="hero-stat">
                <span className="hero-stat-value">{stat.value}</span>
                <span className="hero-stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <DailyTeaser />

      <section id="how" className="section">
        <div className="section-head">
          <span className="section-kicker">Quick Start</span>
          <h2>How it works</h2>
        </div>
        <div className="cards">
          {STEPS.map((step, i) => (
            <div key={step.title} className="card">
              <span className="card-num">0{i + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <span className="section-kicker">Classic Rules</span>
          <h2>Game rules</h2>
        </div>
        <ul className="rules">
          {RULES.map((rule, i) => (
            <li key={rule}>
              <span className="rule-num">0{i + 1}</span>
              <span>{rule}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <div className="section-head">
          <span className="section-kicker">FAQ</span>
          <h2>Common questions</h2>
        </div>
        <div className="faq">
          {FAQ.map((item) => (
            <details key={item.q} className="card">
              <summary>
                <h3>{item.q}</h3>
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
