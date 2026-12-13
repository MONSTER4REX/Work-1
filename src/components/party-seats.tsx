"use client";

import { useState } from "react";

const LAYOUTS = [4, 6, 9] as const;
type Layout = (typeof LAYOUTS)[number];

const PEOPLE = ["R", "M", "S", "D", "T", "N", "P"];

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
          const label = isHost ? "Host" : taken ? `Guest ${i}` : "Open seat";
          return (
            <li key={i} className="flex flex-col items-center gap-2">
              <span
                className={`grid aspect-square w-full max-w-20 place-items-center rounded-full text-xl font-extrabold ${
                  isHost
                    ? "brand-gradient"
                    : taken
                      ? "bg-night-line"
                      : "border-2 border-dashed border-night-line text-mist"
                }`}
                aria-hidden
              >
                {isHost ? "★" : taken ? PEOPLE[(i - 1) % PEOPLE.length] : "+"}
              </span>
              <span className={`text-xs ${taken ? "text-white" : "text-mist"}`}>{label}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
