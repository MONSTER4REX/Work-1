"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { GiftIcon, type GiftKind } from "./gift-icon";

type Side = "violet" | "pink";

const GIFTS: { kind: GiftKind; name: string; value: number }[] = [
  { kind: "heart", name: "Heart", value: 10 },
  { kind: "crown", name: "Crown", value: 99 },
  { kind: "rocket", name: "Rocket", value: 520 },
];

// Demo hosts. Photos: Unsplash License, see public/people/CREDITS.md
const HOSTS: Record<Side, { name: string; photo: string; topic: string }> = {
  violet: { name: "Aanya", photo: "/people/aanya.jpg", topic: "Bollywood unplugged" },
  pink: { name: "Kabir", photo: "/people/kabir.jpg", topic: "Late night stand-up" },
};

const ROUND_SECONDS = 180;
const START = { violet: 1240, pink: 1185 };

type Float = { id: number; side: Side; kind: GiftKind; x: number };

function format(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function PkStage() {
  const [score, setScore] = useState(START);
  const [left, setLeft] = useState(ROUND_SECONDS);
  const [winner, setWinner] = useState<Side | null>(null);
  const [floats, setFloats] = useState<Float[]>([]);
  const [announcement, setAnnouncement] = useState("");
  const nextId = useRef(0);
  const reducedMotion = useRef(false);

  useEffect(() => {
    reducedMotion.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
  }, []);

  const send = useCallback((side: Side, kind: GiftKind, fromViewer: boolean) => {
    const gift = GIFTS.find((g) => g.kind === kind)!;
    setScore((s) => ({ ...s, [side]: s[side] + gift.value }));
    if (!reducedMotion.current) {
      const id = nextId.current++;
      setFloats((f) => [...f, { id, side, kind, x: 30 + Math.random() * 40 }]);
      window.setTimeout(() => setFloats((f) => f.filter((x) => x.id !== id)), 1400);
    }
    if (fromViewer) {
      setAnnouncement(`You sent a ${gift.name} to ${HOSTS[side].name}. +${gift.value} points.`);
    }
  }, []);

  // Round clock. When it ends, show the result briefly, then start a new round.
  useEffect(() => {
    if (winner) {
      const t = window.setTimeout(() => {
        setWinner(null);
        setScore(START);
        setLeft(ROUND_SECONDS);
      }, 4000);
      return () => window.clearTimeout(t);
    }
    const t = window.setInterval(() => setLeft((l) => Math.max(0, l - 1)), 1000);
    return () => window.clearInterval(t);
  }, [winner]);

  useEffect(() => {
    if (left === 0 && !winner) {
      setWinner(score.violet >= score.pink ? "violet" : "pink");
    }
  }, [left, winner, score]);

  // A quiet trickle of audience gifts so the room feels live. Off for reduced motion.
  useEffect(() => {
    if (winner) return;
    const t = window.setInterval(() => {
      if (reducedMotion.current) return;
      const side: Side = Math.random() < 0.5 ? "violet" : "pink";
      const kind: GiftKind = Math.random() < 0.8 ? "heart" : "crown";
      send(side, kind, false);
    }, 2600);
    return () => window.clearInterval(t);
  }, [send, winner]);

  const total = score.violet + score.pink;
  const violetShare = (score.violet / total) * 100;

  return (
    <section
      aria-label="PK battle preview"
      className="relative w-full overflow-hidden rounded-[28px] border border-night-line bg-night-raised"
    >
      <div className="flex items-center justify-between px-5 pt-5 text-sm">
        <span className="flex items-center gap-2 font-semibold">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inset-0 animate-ping rounded-full bg-pink opacity-70" />
            <span className="relative h-2.5 w-2.5 rounded-full bg-pink" />
          </span>
          PK battle
        </span>
        <span className="tabular-nums text-mist" aria-label={`${format(left)} left in this round`}>
          {format(left)}
        </span>
      </div>

      {/* Score bar — the brand's two colours, literally fighting for space */}
      <div className="px-5 pt-4">
        <div className="flex justify-between text-sm font-bold tabular-nums">
          <span className="text-violet-soft">{score.violet.toLocaleString("en-IN")}</span>
          <span className="text-pink-soft">{score.pink.toLocaleString("en-IN")}</span>
        </div>
        <div
          className="mt-2 flex h-3 overflow-hidden rounded-full bg-night"
          role="meter"
          aria-label="Share of points"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(violetShare)}
          aria-valuetext={`${HOSTS.violet.name} ${Math.round(violetShare)} percent, ${HOSTS.pink.name} ${100 - Math.round(violetShare)} percent`}
        >
          <div
            className="h-full bg-violet transition-[width] duration-500 ease-out"
            style={{ width: `${violetShare}%` }}
          />
          <div className="h-full flex-1 bg-pink" />
        </div>
      </div>

      <div className="relative mt-5 grid grid-cols-2">
        {(["violet", "pink"] as const).map((side) => (
          <HostPanel
            key={side}
            side={side}
            leading={side === "violet" ? score.violet > score.pink : score.pink > score.violet}
            floats={floats.filter((f) => f.side === side)}
            disabled={!!winner}
            onGift={(kind) => send(side, kind, true)}
          />
        ))}

        {winner && (
          <div className="absolute inset-0 grid place-items-center bg-night/80 backdrop-blur-sm">
            <p className="text-center text-3xl font-extrabold tracking-tight">
              {HOSTS[winner].name} wins the round
              <span className="mt-1 block text-base font-medium text-mist">
                New round starting…
              </span>
            </p>
          </div>
        )}
      </div>

      <p className="border-t border-night-line px-5 py-3 text-xs text-mist">
        Interactive preview with demo hosts. Gifts sent here are free and use no coins.
      </p>
      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>
    </section>
  );
}

function HostPanel({
  side,
  leading,
  floats,
  disabled,
  onGift,
}: {
  side: Side;
  leading: boolean;
  floats: Float[];
  disabled: boolean;
  onGift: (kind: GiftKind) => void;
}) {
  const host = HOSTS[side];
  const isViolet = side === "violet";
  return (
    <div
      className={`relative flex flex-col items-center px-3 pb-5 pt-6 ${
        isViolet ? "border-r border-night-line" : ""
      }`}
    >
      {/* gift flight layer */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-24 h-0">
        {floats.map((f) => (
          <span
            key={f.id}
            className={`absolute animate-rise ${isViolet ? "text-violet-soft" : "text-pink-soft"}`}
            style={{ left: `${f.x}%` }}
          >
            <GiftIcon kind={f.kind} className="h-7 w-7" />
          </span>
        ))}
      </div>

      <div
        className={`relative h-24 w-24 rounded-full p-[3px] sm:h-28 sm:w-28 ${
          isViolet ? "bg-violet" : "bg-pink"
        } ${leading ? "animate-pulse-ring" : ""}`}
        style={
          {
            "--ring": isViolet ? "rgba(139,54,248,.55)" : "rgba(255,79,173,.55)",
          } as React.CSSProperties
        }
      >
        <Image
          src={host.photo}
          alt=""
          width={112}
          height={112}
          priority
          className="h-full w-full rounded-full object-cover"
        />
      </div>
      <p className="mt-3 text-lg font-bold">{host.name}</p>
      <p className="text-center text-sm text-mist">{host.topic}</p>

      <div className="mt-4 flex gap-1.5 sm:gap-2">
        {GIFTS.map((g) => (
          <button
            key={g.kind}
            type="button"
            disabled={disabled}
            onClick={() => onGift(g.kind)}
            aria-label={`Send ${g.name} to ${host.name}, ${g.value} points`}
            className={`group flex flex-col items-center rounded-2xl border border-night-line bg-night px-2.5 py-2 transition-colors disabled:opacity-40 sm:px-3 ${
              isViolet
                ? "hover:border-violet hover:text-violet-soft"
                : "hover:border-pink hover:text-pink-soft"
            }`}
          >
            <GiftIcon kind={g.kind} className="h-5 w-5" />
            <span className="mt-1 text-[11px] font-semibold tabular-nums text-mist group-hover:text-inherit">
              {g.value}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
