import type { Metadata, Viewport } from "next";
import { Baloo_2, Fredoka, Lilita_One } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import AudioController from "@/components/AudioController";
import { GearIcon, SocialIcon } from "@/components/Icons";
import {
  APP_NAME,
  APP_TAGLINE,
  DEVELOPER_NAME,
  DEVELOPER_ROLE,
  PLAY_STORE_URL,
  SITE_DESCRIPTION,
  SITE_URL,
  SOCIAL_LINKS,
  WEBSITE_URL,
} from "@/lib/site";
import "./globals.css";

const lilitaOne = Lilita_One({
  variable: "--font-display",
  weight: "400",
  subsets: ["latin"],
});

const fredoka = Fredoka({
  variable: "--font-heading",
  subsets: ["latin"],
});

const baloo2 = Baloo_2({
  variable: "--font-body",
  subsets: ["latin"],
});

const TITLE = `${APP_NAME} — Play ${APP_TAGLINE} Online with Friends`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: `%s | ${APP_NAME}` },
  description: SITE_DESCRIPTION,
  applicationName: APP_NAME,
  keywords: [
    "snakes and ladders",
    "snakes and ladders online",
    "play snakes and ladders with friends",
    "multiplayer board game",
    "online board game",
    "snake and ladder game",
    "saap seedhi",
    APP_NAME,
  ],
  authors: [{ name: DEVELOPER_NAME, url: WEBSITE_URL }],
  creator: DEVELOPER_NAME,
  category: "games",
  alternates: { canonical: "/" },
  appleWebApp: { title: APP_NAME },
  openGraph: {
    siteName: APP_NAME,
    title: TITLE,
    description: SITE_DESCRIPTION,
    url: "/",
    locale: "en_US",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: TITLE, description: SITE_DESCRIPTION },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: APP_NAME,
      description: SITE_DESCRIPTION,
      inLanguage: "en",
    },
    {
      "@type": ["VideoGame", "WebApplication"],
      name: `${APP_NAME} — ${APP_TAGLINE}`,
      url: `${SITE_URL}/play`,
      installUrl: PLAY_STORE_URL,
      description: SITE_DESCRIPTION,
      genre: ["Board game", "Family game"],
      gamePlatform: ["Web browser", "Android", "iOS"],
      applicationCategory: "GameApplication",
      operatingSystem: "Any",
      playMode: "MultiPlayer",
      numberOfPlayers: { "@type": "QuantitativeValue", minValue: 2, maxValue: 4 },
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      author: { "@id": `${SITE_URL}/#developer` },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#developer`,
      name: DEVELOPER_NAME,
      jobTitle: DEVELOPER_ROLE,
      url: WEBSITE_URL,
      sameAs: SOCIAL_LINKS.map((link) => link.url),
    },
  ],
};

export const viewport: Viewport = {
  themeColor: "#120908",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${lilitaOne.variable} ${fredoka.variable} ${baloo2.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c") }}
        />
        <header className="site-header">
          <div className="header-inner">
            <Link href="/" className="brand">
              <Image src="/logo.svg" alt="" width={36} height={36} className="brand-logo" priority />
              <span>{APP_NAME}</span>
            </Link>
            <nav className="site-nav">
              <AudioController />
              <Link href="/settings" className="icon-btn" aria-label="Settings" title="Settings">
                <GearIcon />
              </Link>
              <Link href="/play" className="btn btn-primary btn-sm">
                Play Online
              </Link>
            </nav>
          </div>
        </header>
        <main className="flex-1 flex flex-col">{children}</main>
        <footer className="site-footer">
          <div className="footer-inner">
            <div className="footer-top">
              <div className="footer-brand">
                <Link href="/" className="brand">
                  <Image src="/logo.svg" alt="" width={32} height={32} className="brand-logo" />
                  <span>{APP_NAME}</span>
                </Link>
                <p className="footer-tagline">{APP_TAGLINE} · Play live with friends across app &amp; web.</p>
              </div>
              <nav className="footer-links" aria-label="Footer navigation">
                <Link href="/">Home</Link>
                <Link href="/play">Play Online</Link>
                <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">
                  Android App
                </a>
                <Link href="/about">About Us</Link>
                <Link href="/privacy">Privacy</Link>
                <Link href="/contact">Contact</Link>
                <Link href="/settings">Settings</Link>
              </nav>
            </div>
            <div className="footer-follow">
              <span className="footer-follow-label">Follow Us</span>
              <nav className="footer-social" aria-label="Social links">
                {SOCIAL_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-social-btn"
                    aria-label={link.label}
                    title={link.label}
                  >
                    <SocialIcon name={link.label} />
                  </a>
                ))}
              </nav>
            </div>
            <div className="footer-bottom">
              <p>
                Developed by{" "}
                <a href={WEBSITE_URL} target="_blank" rel="noopener noreferrer" className="footer-credit">
                  {DEVELOPER_NAME}
                </a>
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
