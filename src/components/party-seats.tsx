"use client";

import Image from "next/image";
import { useState } from "react";

const LAYOUTS = [4, 6, 9] as const;
type Layout = (typeof LAYOUTS)[number];

// Demo people. Photos: Unsplash License, see public/people/CREDITS.md
const HOST = { name: "Ishita", photo: "/people/party-host.jpg" };
const GUESTS = [
  { name: "Rohan", photo: "/people/guest-1.jpg" },
  { name: "Meera", photo: "/people/guest-2.jpg" },
  { name: "Arjun", photo: "/people/guest-3.jpg" },
  { name: "Dev", photo: "/people/guest-4.jpg" },
  { name: "Tara", photo: "/people/guest-5.jpg" },
  { name: "Nikhil", photo: "/people/guest-6.jpg" },
];

export function PartySeats() {
  const [seats, setSeats] = useState<Layout>(6);
  const cols = seats === 4 ? "grid-cols-2" : "grid-cols-3";

  return (
    <div className="w-full max-w-sm">
      <div role="radiogroup" aria-label="Room size" className="inline-flex rounded-full border border-night-line p-1">
        {LAYOUTS.map((n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={seats === n}
            onClick={() => setSeats(n)}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
              seats === n ? "bg-white text-night" : "text-mist hover:text-white"
            }`}
          >
            {n} seats
          </button>
        ))}
      </div>

      <ul className={`mt-6 grid ${cols} gap-4`} aria-label={`${seats}-seat voice room`}>
        {Array.from({ length: seats }, (_, i) => {
          const isHost = i === 0;
          // Leave the last seat or two open, so the room always has space to join.
          const taken = i < Math.max(1, seats - 2);
          const person = isHost ? HOST : taken ? GUESTS[(i - 1) % GUESTS.length] : null;
          return (
            <li key={i} className="flex flex-col items-center gap-2">
              {person ? (
                <span
                  className={`block aspect-square w-full max-w-20 rounded-full p-[3px] ${
                    isHost ? "brand-gradient" : "bg-night-line"
                  }`}
                >
                  <Image
                    src={person.photo}
                    alt=""
                    width={80}
                    height={80}
                    className="h-full w-full rounded-full object-cover"
                  />
                </span>
              ) : (
                <span
                  className="grid aspect-square w-full max-w-20 place-items-center rounded-full border-2 border-dashed border-night-line text-xl font-extrabold text-mist"
                  aria-hidden
                >
                  +
                </span>
              )}
              <span className={`text-xs ${person ? "text-white" : "text-mist"}`}>
                {person ? (isHost ? `${person.name} · Host` : person.name) : "Open seat"}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
