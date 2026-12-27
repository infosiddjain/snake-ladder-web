# Snakepad website

Next.js site for Snakepad: the Daily Climb, online rooms and the privacy policy the app links to.

```sh
npm install
npm run dev      # http://localhost:3000
npm run build
```

Copy `.env.example` to `.env.local` to use a local game server or to enable the contact form (`HUB_KEY`).

The Daily Climb logic in `lib/daily.ts` is shared with the app (`snake-app/src/utils/daily.ts`). Change both together.
