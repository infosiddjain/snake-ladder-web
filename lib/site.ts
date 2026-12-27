// Names and links also appear in snake-app/src/constants/app.ts — keep them in sync.
// The privacy policy lives only here; the app links to /privacy.
export const APP_NAME = "Snakepad";
export const APP_TAGLINE = "Snakes & Ladders";
export const APP_VERSION = "1.1.0";
export const DEVELOPER_NAME = "Siddharth Gauri";
export const DEVELOPER_ROLE = "Full-stack & Mobile Developer";
export const SUPPORT_EMAIL = "siddharthgauri.apps@outlook.com";
export const WEBSITE_URL = "https://portfolio-five-brown-mafnjkhjpf.vercel.app";
// This site's own address (GAME_WEBSITE_URL in the app). Used for canonical URLs, the sitemap and social cards.
export const SITE_URL = "https://snake-ladder-web-one.vercel.app";
export const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.infosiddjain.snakepad";
export const SITE_DESCRIPTION =
  "Play Snakes & Ladders (Saap Sidi) free: a new Daily Climb puzzle every day, and live rooms with friends in your browser or the Snakepad app. No sign-up, no ads.";
export const SOCIAL_LINKS = [
  { label: "GitHub", url: "https://github.com/infosiddjain" },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/infosiddjain/" },
  { label: "X (Twitter)", url: "https://x.com/infosiddjain" },
  { label: "Instagram", url: "https://www.instagram.com/infosiddjain/" },
  { label: "Facebook", url: "https://www.facebook.com/infosiddjain" },
];
export const PRIVACY_EFFECTIVE_DATE = "27 December 2026";

export const emailUrl = (subject: string) =>
  `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}`;

export const PRIVACY_SECTIONS = [
  {
    title: "Overview",
    body: [
      `${DEVELOPER_NAME} built ${APP_NAME}, an app and website for playing Snakes & Ladders. This policy covers both and explains what information they handle and why.`,
      "There are no accounts, no advertising, no analytics and no tracking, and we never sell information.",
    ],
  },
  {
    title: "Stored on Your Device",
    body: [
      "Your sound and reminder settings, your Daily Climb results and streak, the player name you last used online, and whether you have seen the introduction. The app also keeps a count of launches and the date it was first opened, to decide when to ask Google Play for its rating card.",
      "None of this is sent to us, except the player name when you join an online room. Uninstall the app or clear your browser’s site data to delete it.",
    ],
  },
  {
    title: "Online Rooms",
    body: [
      "When you play online, the player name you type and your moves are sent to our game server over an encrypted connection and shown to the other players in the room. You can use any nickname.",
      "They are held in the server’s memory only while the room is open and are deleted when everyone has left. They are never saved to a database.",
    ],
  },
  {
    title: "Contact Form and Email",
    body: [
      "If you write to us, we receive the name, email address and message you enter. We use them only to answer you. Messages from the website form reach us through the form service hub-form.vercel.app.",
      `To have your message deleted, email ${SUPPORT_EMAIL}.`,
    ],
  },
  {
    title: "Service Providers",
    body: [
      "The website is hosted by Vercel and the game server by Render. Like any host, they receive your IP address and basic request details when you connect, and may keep them in short-term logs to deliver and protect the service.",
      "The app may ask Google Play to show its rating card. Google runs that card under its own privacy policy, and we are not told whether you saw it or what you chose.",
    ],
  },
  {
    title: "Notifications and Permissions",
    body: [
      "The daily reminder is off until you turn it on, and Android then asks for your permission. Reminders are created on your phone, not sent from a server, and you can switch them off in Settings at any time.",
      "The app never asks for your contacts, location, camera, microphone or files. Games on one phone, against the computer and the Daily Climb work without internet.",
    ],
  },
  {
    title: "Children’s Privacy",
    body: [
      "The game is suitable for all ages. We do not knowingly collect personal information from children. Children should use a nickname in online rooms and ask a parent before contacting us. If you believe a child has sent us personal information, email us and we will delete it.",
    ],
  },
  {
    title: "Changes and Contact",
    body: [
      "If this policy changes, the new version will be posted here with a new effective date.",
      `Questions? Write to ${SUPPORT_EMAIL}.`,
    ],
  },
];
