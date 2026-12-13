import type { Metadata, Viewport } from "next";
import { Urbanist } from "next/font/google";
import "./globals.css";

const urbanist = Urbanist({
  subsets: ["latin"],
  variable: "--font-urbanist",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Celebrity Stream — live rooms, party rooms and PK battles",
  description:
    "Watch creators go live, join voice party rooms and back your favourite host in PK battles. One account on web, Android and iPhone.",
  openGraph: {
    title: "Celebrity Stream",
    description: "Live rooms where every gift moves the score.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#130B20",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={urbanist.variable}>
      <body>{children}</body>
    </html>
  );
}
