import type { Metadata } from "next";
import { PRIVACY_EFFECTIVE_DATE, PRIVACY_SECTIONS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "No accounts, no ads and no tracking. Read what the Snakepad app and website store on your device, and what happens when you play online or contact us.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="panel panel-wide">
      <div className="panel-head">
        <span className="section-kicker">Legal</span>
        <h1>Privacy Policy</h1>
        <p className="muted">Effective {PRIVACY_EFFECTIVE_DATE}</p>
      </div>
      <div className="responsive-grid">
        {PRIVACY_SECTIONS.map((section) => (
          <div key={section.title} className="card">
            <h3>{section.title}</h3>
            {section.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
