"use client";

import { useEffect, useState } from "react";
import { API_URL } from "@/lib/config";

const LABELS = {
  checking: "Waking up the game server…",
  online: "Online rooms are ready",
  offline: "Online rooms are unavailable right now. The Daily Climb still works.",
};

/** Pings the game server, which also wakes it if it was asleep. */
export default function BackendStatus() {
  const [status, setStatus] = useState<keyof typeof LABELS>("checking");

  useEffect(() => {
    fetch(API_URL)
      .then((res) => setStatus(res.ok ? "online" : "offline"))
      .catch(() => setStatus("offline"));
  }, []);

  return (
    <div className="status-pill" data-status={status} role="status">
      <span className="status-dot" />
      <span>{LABELS[status]}</span>
    </div>
  );
}
