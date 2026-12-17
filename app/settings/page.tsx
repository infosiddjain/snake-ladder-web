import type { Metadata } from "next";
import SettingsForm from "@/components/SettingsForm";

export const metadata: Metadata = {
  title: "Settings",
  alternates: { canonical: "/settings" },
  robots: { index: false, follow: true },
};

export default function SettingsPage() {
  return (
    <div className="panel">
      <div className="panel-head">
        <span className="section-kicker">Preferences</span>
        <h1>Settings</h1>
        <p className="muted">
          Manage background music and sound effects while playing in your browser.
        </p>
      </div>
      <SettingsForm />
    </div>
  );
}
