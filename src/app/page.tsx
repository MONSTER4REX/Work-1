import Image from "next/image";
import { PkStage } from "@/components/pk-stage";
import { PartySeats } from "@/components/party-seats";

const NAV = [
  { href: "#rooms", label: "Live rooms" },
  { href: "#creators", label: "Creators" },
  { href: "#agencies", label: "Agencies" },
  { href: "#safety", label: "Safety" },
];

const EARNING_STEPS = [
  { title: "Go live and receive gifts", body: "Fans send gifts from their coin balance while you stream, host a party room or battle." },
  { title: "Gifts become points", body: "Every gift you receive is added to your earnings as points, with the rate shown in your studio." },
  { title: "Verify once", body: "Confirm your identity and bank or UPI details a single time before your first withdrawal." },
  { title: "Withdraw to UPI or bank", body: "Request a withdrawal from your available points and follow its status until it lands." },
];

const SAFETY = [
  { title: "Adults only", body: "Celebrity Stream is for people aged 18 and over." },
  { title: "Verified creators", body: "Every creator confirms their identity before they can earn." },
  { title: "Report and block in every room", body: "One tap reaches our moderation team, which can end a stream at any time." },
  { title: "Coins are for gifting", body: "Coins can only be spent on gifts. They are never gambled, and viewers can't cash them out." },
];

const PLATFORMS = [
  { name: "Web", detail: "Watch, chat and broadcast from your browser" },
  { name: "Android", detail: "Google Play" },
  { name: "iPhone", detail: "App Store" },
];

function Logo({ size = 36 }: { size?: number }) {
  return (
    <span className="flex items-center gap-2.5">
      <Image src="/brand-mark.png" alt="" width={size} height={size} priority />
      <span className="text-lg font-extrabold tracking-tight">Celebrity Stream</span>
    </span>
  );
}

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-night"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-40 border-b border-night-line/60 bg-night/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <a href="#" aria-label="Celebrity Stream home">
            <Logo />
          </a>
          <nav aria-label="Main" className="hidden items-center gap-7 text-sm font-semibold text-mist md:flex">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="transition-colors hover:text-white">
                {n.label}
              </a>
            ))}
          </nav>
          <a
            href="#download"
            className="rounded-full bg-white px-4 py-2 text-sm font-bold text-night transition-colors hover:bg-pink-soft"
          >
            Get the app
          </a>
        </div>
      </header>

      <main id="main">
        {/* Hero */}
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-20 pt-14 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pt-24">
          <div>
            <h1 className="text-[clamp(3rem,7.5vw,5.75rem)] font-extrabold leading-[0.93] tracking-[-0.035em]">
              Every gift moves the room.
            </h1>
            <p className="mt-7 max-w-[34ch] text-xl leading-relaxed text-mist">
              Watch creators go live, pull up a seat in a voice party and back your favourite host
              when two of them go head to head.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#download"
                className="brand-gradient rounded-full px-6 py-3.5 text-base font-bold transition-opacity hover:opacity-90"
              >
                Get the app
              </a>
              <a
                href="#creators"
                className="rounded-full border border-night-line px-6 py-3.5 text-base font-bold transition-colors hover:border-white"
              >
                Stream as a creator
              </a>
            </div>
            <p className="mt-6 text-sm text-mist">
              Try it: send a gift to either host and watch the score bar move.
            </p>
          </div>
          <PkStage />
        </section>

        {/* Formats */}
        <section id="rooms" className="border-t border-night-line">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
            <h2 className="max-w-[18ch] text-[clamp(2.25rem,4.5vw,3.5rem)] font-extrabold leading-[1.02] tracking-[-0.03em]">
              Three ways to be in the room
            </h2>

            <div className="mt-14 divide-y divide-night-line border-y border-night-line">
              <article className="grid gap-4 py-10 md:grid-cols-[1fr_1.2fr] md:gap-12">
                <h3 className="text-3xl font-extrabold tracking-tight">Solo live</h3>
                <p className="max-w-[52ch] text-lg leading-relaxed text-mist">
                  One creator, one camera, a room full of people. Chat in real time, send gifts that
                  play on screen for everyone, and follow the hosts you want to see again.
                </p>
              </article>

              <article className="grid gap-8 py-10 md:grid-cols-[1fr_1.2fr] md:gap-12">
                <div>
                  <h3 className="text-3xl font-extrabold tracking-tight">Party rooms</h3>
                  <p className="mt-4 max-w-[40ch] text-lg leading-relaxed text-mist">
                    Voice rooms with four, six or nine seats. The host invites people up, everyone
                    else listens in and joins the chat.
                  </p>
                </div>
                <PartySeats />
              </article>

              <article className="grid gap-4 py-10 md:grid-cols-[1fr_1.2fr] md:gap-12">
                <h3 className="text-3xl font-extrabold tracking-tight">PK battles</h3>
                <p className="max-w-[52ch] text-lg leading-relaxed text-mist">
                  Two hosts share a split screen for a timed round. Gifts from each audience add to
                  their host&rsquo;s score, and the scoreboard updates live for everyone watching.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Creators */}
        <section id="creators" className="bg-night-raised">
          <div className="mx-auto grid max-w-6xl gap-14 px-4 py-20 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:py-28">
            <div>
              <h2 className="text-[clamp(2.25rem,4.5vw,3.5rem)] font-extrabold leading-[1.02] tracking-[-0.03em]">
                Get paid for the gifts your fans send
              </h2>
              <p className="mt-6 max-w-[40ch] text-lg leading-relaxed text-mist">
                Your studio shows what you&rsquo;ve earned, what&rsquo;s ready to withdraw and where
                every payout stands. Stream from your phone or straight from your browser.
              </p>
            </div>
            <ol className="space-y-8">
              {EARNING_STEPS.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[3rem_1fr] gap-4">
                  <span
                    className="grid h-12 w-12 place-items-center rounded-full border border-night-line text-lg font-extrabold text-pink-soft"
                    aria-hidden
                  >
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-xl font-bold">{s.title}</h3>
                    <p className="mt-1.5 max-w-[48ch] leading-relaxed text-mist">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Agencies */}
        <section id="agencies" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <h2 className="text-[clamp(2.25rem,4.5vw,3.5rem)] font-extrabold leading-[1.02] tracking-[-0.03em]">
              Run an agency of creators
            </h2>
            <div className="space-y-5 text-lg leading-relaxed text-mist">
              <p>
                Invite creators to your agency, see how each of them is performing and track the
                commission you earn from their streams, all from one dashboard.
              </p>
              <p>
                The full agency portal runs on the web, with a lighter version in the Android and
                iPhone apps for checking in on the go.
              </p>
            </div>
          </div>
        </section>

        {/* Safety */}
        <section id="safety" className="border-t border-night-line">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
            <h2 className="max-w-[20ch] text-[clamp(2.25rem,4.5vw,3.5rem)] font-extrabold leading-[1.02] tracking-[-0.03em]">
              Built for adults, watched over by people
            </h2>
            <dl className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2">
              {SAFETY.map((s) => (
                <div key={s.title} className="border-l-2 border-violet pl-5">
                  <dt className="text-xl font-bold">{s.title}</dt>
                  <dd className="mt-1.5 max-w-[44ch] leading-relaxed text-mist">{s.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Download */}
        <section id="download" className="px-4 pb-20 sm:px-6 lg:pb-28">
          <div className="brand-gradient mx-auto max-w-6xl rounded-[32px] px-6 py-14 sm:px-12 lg:py-20">
            <h2 className="max-w-[16ch] text-[clamp(2.25rem,5vw,4rem)] font-extrabold leading-[1] tracking-[-0.03em]">
              One account on every screen
            </h2>
            <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-white/85">
              Sign in on web, Android or iPhone and pick up where you left off: same coins, same
              follows, same rooms.
            </p>
            <ul className="mt-10 grid gap-3 sm:grid-cols-3">
              {PLATFORMS.map((p) => (
                <li key={p.name} className="rounded-2xl bg-night/90 px-5 py-4">
                  <p className="text-lg font-extrabold">{p.name}</p>
                  <p className="text-sm text-mist">{p.detail}</p>
                  <p className="mt-3 text-sm font-semibold text-pink-soft">Coming soon</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="border-t border-night-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
          <Logo size={30} />
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-mist">
            <a href="/help" className="hover:text-white">Help</a>
            <a href="/legal" className="hover:text-white">Terms</a>
            <a href="/privacy" className="hover:text-white">Privacy</a>
            <a href="/delete-account" className="hover:text-white">Delete account</a>
          </nav>
          <p className="text-sm text-mist">© {new Date().getFullYear()} Celebrity Stream</p>
        </div>
      </footer>
    </>
  );
}
