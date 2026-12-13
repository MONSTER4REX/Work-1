export type GiftKind = "heart" | "crown" | "rocket";

export function GiftIcon({ kind, className }: { kind: GiftKind; className?: string }) {
  const common = {
    className,
    viewBox: "0 0 24 24",
    fill: "currentColor",
    "aria-hidden": true,
  } as const;

  if (kind === "heart") {
    return (
      <svg {...common}>
        <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.1 4.6 2.7 1-1.6 2.5-2.7 4.6-2.7 3.7 0 5.8 3.9 4.3 7.3C18.1 16.4 12 21 12 21Z" />
      </svg>
    );
  }
  if (kind === "crown") {
    return (
      <svg {...common}>
        <path d="M3 8.5 7.5 12 12 5l4.5 7L21 8.5 19.2 18H4.8L3 8.5Z" />
        <rect x="4.8" y="19.2" width="14.4" height="2" rx="1" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M14.5 2.5c3.6.6 6.4 3.4 7 7l-6.6 6.6-6-6 5.6-7.6Z" />
      <path d="M8.2 10.4 4 10.9l-2 3.1 4.6.6 1.6-4.2Zm5.4 5.4-.5 4.2-3.1 2-.6-4.6 4.2-1.6Z" />
      <path d="M5.6 16.2c-1.6.6-2.6 2.6-2.6 4.8 2.2 0 4.2-1 4.8-2.6l-2.2-2.2Z" />
    </svg>
  );
}
