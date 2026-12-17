"use client";

import { useEffect, useState } from "react";

// Set these when the store listings are live (e.g. in .env.local or the hosting environment).
// Until then the buttons show "Coming soon" and are not links.
const PLAY_URL = process.env.NEXT_PUBLIC_PLAY_STORE_URL;
const APP_STORE_URL = process.env.NEXT_PUBLIC_APP_STORE_URL;

type Store = "play" | "apple";

const STORES: Record<Store, { label: string; device: string; url?: string; icon: React.ReactNode }> = {
  play: {
    label: "Google Play",
    device: "Android",
    url: PLAY_URL,
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden>
        <path d="M4.2 2.6c-.3.3-.5.8-.5 1.4v16c0 .6.2 1.1.5 1.4l9.1-9.4-9.1-9.4Z" />
        <path d="m16.4 8.6-2.6-2.7L5.6 1.6c-.3-.2-.7-.2-1 0l9.6 9.9 2.2-2.9Z" opacity=".75" />
        <path d="m16.4 15.4-2.2-2.9-9.6 9.9c.3.2.7.2 1 0l8.2-4.3 2.6-2.7Z" opacity=".75" />
        <path d="m19.9 10.4-3.5-1.8-2.6 3.4 2.6 3.4 3.5-1.8c1-.5 1-2.7 0-3.2Z" opacity=".9" />
      </svg>
    ),
  },
  apple: {
    label: "App Store",
    device: "iPhone",
    url: APP_STORE_URL,
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden>
        <path d="M16.4 12.6c0-2.5 2-3.6 2.1-3.7-1.2-1.7-3-1.9-3.6-1.9-1.5-.2-3 .9-3.8.9-.8 0-2-.9-3.3-.8-1.7 0-3.3 1-4.2 2.5-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8s2 .8 3.3.8c1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9 0 0-2.8-1.1-2.8-4.4ZM14 5.2c.7-.8 1.2-2 1-3.2-1 0-2.2.7-3 1.5-.6.7-1.2 1.9-1 3.1 1.1.1 2.3-.6 3-1.4Z" />
      </svg>
    ),
  },
};

function detect(): Store | null {
  const ua = navigator.userAgent;
  if (/android/i.test(ua)) return "play";
  if (/iphone|ipad|ipod/i.test(ua) || (/macintosh/i.test(ua) && navigator.maxTouchPoints > 1)) return "apple";
  return null;
}

export function StoreButtons() {
  // Render both in a fixed order on the server; on a phone, put that phone's store first.
  const [first, setFirst] = useState<Store | null>(null);
  useEffect(() => setFirst(detect()), []);

  const order: Store[] = first === "apple" ? ["apple", "play"] : ["play", "apple"];

  return (
    <ul className="mt-10 flex flex-col gap-3 sm:flex-row">
      {order.map((key) => {
        const s = STORES[key];
        const live = Boolean(s.url);
        const inner = (
          <>
            {s.icon}
            <span className="flex flex-col leading-tight">
              <span className="text-xs text-mist">{live ? `Get it for ${s.device} on` : `${s.device} · coming soon to`}</span>
              <span className="text-lg font-extrabold">{s.label}</span>
            </span>
          </>
        );
        const cls = `flex min-w-60 items-center gap-3 rounded-2xl bg-night px-5 py-3.5 ${
          first === key ? "ring-2 ring-white" : ""
        }`;
        return (
          <li key={key}>
            {live ? (
              <a href={s.url} className={`${cls} transition-colors hover:bg-night-raised`} rel="noopener">
                {inner}
              </a>
            ) : (
              <span className={`${cls} cursor-default opacity-90`} aria-disabled="true">
                {inner}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
