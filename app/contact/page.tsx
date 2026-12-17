import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { APP_NAME, emailUrl, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Report a bug, suggest an idea or send feedback about Snakepad, the online Snakes & Ladders game.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="panel contact-panel">
      <div className="panel-head">
        <span className="section-kicker">Get In Touch</span>
        <h1>Contact Us</h1>
        <p className="muted">
          Found a bug, have an idea, or simply enjoyed a game? Write to us below or reach out directly.
        </p>
        <a href={emailUrl(`${APP_NAME} Support`)} className="email-pill">
          {SUPPORT_EMAIL}
        </a>
      </div>
      <ContactForm />
    </div>
  );
}
