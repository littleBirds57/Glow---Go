import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import type { FormEvent, ReactNode } from "react";

import eventImg from "~/assets/event.jpg";
import heroImg from "~/assets/hero.jpg";

export const Route = createFileRoute("/")({
  component: Home,
});

/* ---------------------------------- Icons --------------------------------- */

type IconName = "hair" | "nails" | "makeup" | "brows" | "blowouts" | "event" | "moms" | "pro" | "rings" | "pin" | "sparkle" | "check" | "group" | "gift";

const ICON_PATHS: Record<IconName, string[]> = {
  hair: [
    "M6 6c0-1.5 1.2-2.8 2.8-2.8S11.6 4.5 11.6 6v10.5",
    "M17.5 6c0-1.5-1.2-2.8-2.8-2.8S12 4.5 12 6v10.5",
    "M6 6v3.5M17.5 6v3.5",
  ],
  nails: [
    "M9 3h6",
    "M9.5 3v4h5V3",
    "M8 7h8v4",
    "M9.5 11h5v9a1.5 1.5 0 0 1-1.5 1.5h-2A1.5 1.5 0 0 1 9.5 20z",
    "M11.5 14.5v3",
  ],
  makeup: ["M4 20c4.5-4.5 9-9 13.5-13.5", "M14.5 4.5l5 5-2.5 2.5-5-5z"],
  brows: [
    "M4 9.5c2.5-1.8 13.5-1.8 16 0",
    "M5.5 14c2.6-2 10.4-2 13 0",
    "M9.5 14c1.5 1 3.5 1 5 0",
  ],
  blowouts: ["M3 8h9.5a3 3 0 1 0-3-3", "M3 12h14a3 3 0 1 1-3 3", "M3 16.5h6.5"],
  event: [
    "M5 4h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z",
    "M8 2.5V6M16 2.5V6M4 9.5h16",
    "M12 13.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z",
  ],
  moms: [
    "M12 20.5s-7.2-4.4-9.4-8.7C1.2 8.6 3.4 5.5 6.8 5.5c2 0 3.6 1 4.7 2.6h1c1.1-1.6 2.7-2.6 4.7-2.6 3.4 0 5.6 3.1 4.2 6.3-2.2 4.3-9.4 8.7-9.4 8.7z",
  ],
  pro: [
    "M4 7.5h16a1 1 0 0 1 1 1V19a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8.5a1 1 0 0 1 1-1z",
    "M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5",
    "M3 13h18",
  ],
  rings: [
    "M8.5 14a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11z",
    "M15.5 11a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11z",
    "M19 18.5l1 2.5-3-.5z",
  ],
  pin: [
    "M12 21.5s-7-5.8-7-10.8a7 7 0 0 1 14 0c0 5-7 10.8-7 10.8z",
    "M12 13.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  ],
  sparkle: ["M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"],
  check: ["M4.5 12.5l5 5 10-11"],
  group: [
    "M9 11.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z",
    "M3.5 20.5c0-3 2.4-5.5 5.5-5.5s5.5 2.5 5.5 5.5",
    "M16.5 4.9a3.4 3.4 0 0 1 0 6.7",
    "M17.3 15.2c2.2.8 3.2 2.6 3.2 5.3",
  ],
  gift: [
    "M20 12v8a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-8",
    "M2.5 12h19",
    "M12 12v9",
    "M12 12c0-3.5-2-7-5.5-7a2.8 2.8 0 0 0 0 5.6H12z",
    "M12 12c0-3.5 2-7 5.5-7a2.8 2.8 0 0 1 0 5.6H12z",
  ],
};

function ServiceIcon({ name, className = "h-6 w-6" }: { name: IconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {ICON_PATHS[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

/* ---------------------------------- Data ---------------------------------- */

const SERVICES = [
  {
    name: "hair",
    title: "Hair",
    blurb: "Cuts, color, and styling — from a quick refresh to a full transformation.",
  },
  {
    name: "nails",
    title: "Nails",
    blurb: "Manicures and pedicures — gels, dips, and healthy natural care.",
  },
  {
    name: "makeup",
    title: "Makeup",
    blurb: "Everyday fresh to full glam, tailored to your features and your day.",
  },
  {
    name: "brows",
    title: "Brows",
    blurb: "Shaping, tinting, and lamination for your best frame.",
  },
  {
    name: "blowouts",
    title: "Blowouts",
    blurb: "A wash, a style, and bounce — done at your door, ready to go.",
  },
  {
    name: "event",
    title: "Event Prep",
    blurb: "Bridal, parties, and big days — get the whole crew glam-ready together.",
  },
] as const;

const SINGLE_SERVICES = [
  { name: "Blowout", price: "$65", link: "https://buy.stripe.com/14A3cv3md6wIcVD81U4ow00" },
  { name: "Hair Styling", price: "$85", link: "https://buy.stripe.com/7sY5kDaOFcV69Jr0zs4ow01" },
  { name: "Makeup Application", price: "$95", link: "https://buy.stripe.com/bJe3cvaOF1co5tbbe64ow02" },
  { name: "Event Makeup", price: "$125", link: "https://buy.stripe.com/bJe00j4qh4oAg7Pgyq4ow03" },
  { name: "Brow Styling", price: "$45", link: "https://buy.stripe.com/4gMbJ16yp8EQdZH6XQ4ow04" },
  { name: "Gel Manicure", price: "$70", link: "https://buy.stripe.com/6oUdR93md8EQ6xf6XQ4ow05" },
  { name: "Gel Pedicure", price: "$85", link: "https://buy.stripe.com/bJeaEX2i95sE1cVbe64ow06" },
] as const;

const PACKAGES = [
  { name: "Blowout + Makeup", price: "$150", link: "https://buy.stripe.com/7sY4gz8Gx3kw3l3fum4ow07" },
  { name: "Date-Night Package", price: "$175", link: "https://buy.stripe.com/cNi6oH8Gx2gs5tbbe64ow08" },
  { name: "Girls' Night Package", price: "$225/person", link: "https://buy.stripe.com/5kQ9ATf4Vf3eaNv6XQ4ow09" },
  { name: "Bridal Trial", price: "$150", link: "https://buy.stripe.com/6oUbJ1f4V6wIdZHdme4ow0a" },
  { name: "Bridal Day-of", price: "$225+", link: "" },
  { name: "Full Glam Package", price: "$275", link: "https://buy.stripe.com/4gM8wPf4V8EQ1cVaa24ow0b" },
] as const;

const GROUP_EXAMPLES = [
  {
    icon: "group" as const,
    title: "Girls' Night",
    math: "4 friends × $175 = ",
    total: "$700",
    copy: "We bring the glam to the party — hair, makeup, and vibes for the whole crew.",
    payLink: "https://buy.stripe.com/5kQ9ATf4Vf3eaNv6XQ4ow09",
  },
  {
    icon: "rings" as const,
    title: "Bridal Party",
    math: "bride + 4 bridesmaids ≈ ",
    total: "$1,125",
    copy: "One team, one venue — the bride and her crew styled together, no shuttling between salons.",
    payLink: "",
  },
  {
    icon: "pin" as const,
    title: "Hotel Glam",
    math: "3 people × $175 = ",
    total: "$525",
    copy: "Turn your hotel room into the glam suite — everyone camera-ready for the night ahead.",
    payLink: "",
  },
] as const;

const STEPS = [
  {
    title: "Pick a service",
    blurb: "Hair, nails, makeup, brows, blowouts, or full event prep — choose what you need.",
  },
  {
    title: "Pick a time and place",
    blurb: "Tell us when works and where you'll be: home, office, or your event venue.",
  },
  {
    title: "We come to you",
    blurb: "Your stylist arrives ready to work. You sit back and enjoy the transformation.",
  },
] as const;

const AUDIENCES = [
  {
    icon: "moms" as const,
    title: "Busy moms",
    blurb: "Glam that fits around nap time and school runs — no sitters, no waiting rooms.",
  },
  {
    icon: "pro" as const,
    title: "Professionals",
    blurb: "Lunch-hour blowouts and meeting-ready makeup, at your desk or your door.",
  },
  {
    icon: "rings" as const,
    title: "Weddings & events",
    blurb: "Bridal parties and big days — we style your crew together, wherever you celebrate.",
  },
] as const;

const SERVICE_OPTIONS = ["Hair", "Nails", "Makeup", "Brows", "Blowouts", "Event prep"] as const;

/* SEO handoff §3 — FAQ content (all answers honest and true of the business). */

const FAQS = [
  {
    q: "How does mobile beauty work?",
    a: "You pick a service and time on the site, pay to reserve (fixed-price items) or send a booking request (Bridal Day-of, groups), and we confirm by email or phone. Your stylist arrives with everything needed — you don't go anywhere.",
  },
  {
    q: "What areas do you serve?",
    a: "Our local service area includes Camarillo and surrounding areas — and we travel up to 500 miles for events and destination glam. The mobile convenience fee is included within the local service area; an additional travel fee applies outside it.",
  },
  {
    q: "What does it cost?",
    a: "Single services start at $45 (brow styling), $65 (blowout), $70 (gel manicure), $85 (hair styling, gel pedicure), $95 (makeup application), and $125 (event makeup). Packages start at $150. Bridal Day-of is quote-based from $225. Pay online to reserve.",
  },
  {
    q: "What should I do to prepare for my appointment?",
    a: "For makeup: arrive with clean, moisturized skin (or tell us your routine). For hair: hair washed and dry (or book a blowout-inclusive service). For nails: remove polish if you have it. We bring everything else — tell us your preferences in the booking notes.",
  },
  {
    q: "Do you do groups and events?",
    a: "Yes. Girls' nights, bridal parties, and hotel glam: one booking, everyone styled together. Group totals depend on the services chosen; send a request for an exact quote.",
  },
  {
    q: "How do I pay?",
    a: "Book & pay online for fixed-price services and packages (secure checkout). Bridal Day-of and large groups: send a request and we confirm pricing before anything is charged.",
  },
  {
    q: "Can I book for someone else (a gift)?",
    a: "Yes — book with their details or gift a service; let us know in the notes so we confirm with the right person.",
  },
  {
    q: "What if I need to change my appointment?",
    a: "Contact us through the booking confirmation email; we'll reschedule when availability allows.",
  },
] as const;

/* --------------------------------- Helpers -------------------------------- */

function SectionHeading({
  eyebrow,
  title,
  sub,
  dark = false,
}: {
  eyebrow: string;
  title: ReactNode;
  sub?: string;
  dark?: boolean;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-rose-600">{eyebrow}</p>
      <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {sub ? (
        <p className={`mt-4 text-base leading-relaxed sm:text-lg ${dark ? "text-cream-100/70" : "text-espresso-600"}`}>
          {sub}
        </p>
      ) : null}
    </div>
  );
}

/* ---------------------------------- Header -------------------------------- */

function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-espresso-900/5 bg-cream-50/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-rose-400 to-rose-700 font-display text-lg font-bold text-cream-50 shadow-sm">
            G
          </span>
          <span className="leading-tight">
            <span className="block font-display text-lg font-semibold tracking-tight">Glow &amp; Go</span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.28em] text-espresso-500">
              Mobile Beauty
            </span>
          </span>
        </a>
        <nav className="hidden items-center gap-8 text-sm font-medium text-espresso-700 md:flex">
          <a href="#services" className="transition-colors hover:text-rose-600">
            Services
          </a>
          <a href="#pricing" className="transition-colors hover:text-rose-600">
            Pricing
          </a>
          <a href="#how" className="transition-colors hover:text-rose-600">
            How it works
          </a>
          <a href="#who" className="transition-colors hover:text-rose-600">
            For you
          </a>
        </nav>
        <a
          href="#book"
          className="rounded-full bg-espresso-900 px-5 py-2.5 text-sm font-semibold text-cream-50 shadow-sm transition-colors hover:bg-rose-700"
        >
          Book now
        </a>
      </div>
    </header>
  );
}

/* ----------------------------------- Hero --------------------------------- */

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-16">
      {/* soft warm background wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60rem_34rem_at_75%_-10%,rgba(196,112,117,0.16),transparent),radial-gradient(50rem_30rem_at_-10%_30%,rgba(217,178,106,0.14),transparent)]"
      />
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-10 sm:px-8 sm:pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pb-24 lg:pt-20">
        {/* Copy */}
        <div className="max-w-xl">
          <p
            className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-rose-500/20 bg-blush-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-rose-700"
            style={{ animationDelay: "0ms" }}
          >
            <ServiceIcon name="sparkle" className="h-3.5 w-3.5" />
            Mobile beauty studio
          </p>
          <h1
            className="animate-fade-up mt-5 font-display text-[2.6rem] font-semibold leading-[1.06] tracking-tight text-espresso-900 sm:text-6xl lg:text-[4.1rem]"
            style={{ animationDelay: "80ms" }}
          >
            Salon-quality beauty,{" "}
            <em className="italic text-rose-600">at your door.</em>
          </h1>
          <p
            className="animate-fade-up mt-5 text-lg leading-relaxed text-espresso-600 sm:text-xl"
            style={{ animationDelay: "160ms" }}
          >
            Hair, nails, makeup, brows, and blowouts — delivered to wherever you are. You pick
            the service, the time, and the place. We bring the rest.
          </p>
          <p
            className="animate-fade-up mt-3 flex items-start gap-2 text-[15px] font-medium text-espresso-600"
            style={{ animationDelay: "200ms" }}
          >
            <ServiceIcon name="pin" className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
            <span>Serving Camarillo and surrounding areas — up to 500 miles for events.</span>
          </p>
          <div
            className="animate-fade-up mt-8 flex flex-wrap items-center gap-4"
            style={{ animationDelay: "240ms" }}
          >
            <a
              href="#book"
              className="rounded-full bg-rose-600 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-rose-600/25 transition-all hover:-translate-y-0.5 hover:bg-rose-700"
            >
              Book now
            </a>
            <a
              href="#services"
              className="rounded-full border border-espresso-900/15 bg-white/70 px-7 py-3.5 text-base font-semibold text-espresso-800 transition-colors hover:border-rose-500/40 hover:text-rose-700"
            >
              Explore services
            </a>
          </div>
          <ul
            className="animate-fade-up mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-espresso-600"
            style={{ animationDelay: "320ms" }}
          >
            {["Home", "Office", "Event venue"].map((place) => (
              <li key={place} className="flex items-center gap-2">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-blush-100 text-rose-600">
                  <ServiceIcon name="check" className="h-3 w-3" />
                </span>
                {place}
              </li>
            ))}
          </ul>
        </div>

        {/* Visual */}
        <div className="animate-fade-up relative" style={{ animationDelay: "200ms" }}>
          <div
            aria-hidden="true"
            className="absolute -right-6 -top-6 -z-10 h-40 w-40 rounded-full bg-blush-200 blur-2xl"
          />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/60 shadow-2xl shadow-espresso-900/20 ring-1 ring-espresso-900/10">
            <img
              src={heroImg}
              alt="A stylist applying the finishing touches to a client's makeup in a bright, stylish home"
              className="aspect-[4/3] w-full object-cover"
              loading="eager"
            />
          </div>
          {/* floating card: top-left */}
          <div className="animate-float-slow absolute -left-3 top-6 hidden rounded-2xl bg-white/95 px-4 py-3 shadow-xl shadow-espresso-900/10 backdrop-blur sm:block lg:-left-8">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-blush-100 text-rose-600">
                <ServiceIcon name="sparkle" className="h-4.5 w-4.5" />
              </span>
              <div className="text-left">
                <p className="text-sm font-semibold text-espresso-900">Salon-quality</p>
                <p className="text-xs text-espresso-500">without the salon</p>
              </div>
            </div>
          </div>
          {/* floating card: bottom-right */}
          <div className="animate-float-slow absolute -bottom-5 right-4 hidden rounded-2xl bg-white/95 px-4 py-3 shadow-xl shadow-espresso-900/10 backdrop-blur sm:block lg:-right-6" style={{ animationDelay: "1.2s" }}>
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-blush-100 text-rose-600">
                <ServiceIcon name="pin" className="h-4.5 w-4.5" />
              </span>
              <div className="text-left">
                <p className="text-sm font-semibold text-espresso-900">We come to you</p>
                <p className="text-xs text-espresso-500">your place, your time</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------- Services ------------------------------- */

function Services() {
  return (
    <section id="services" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Services"
          title="Everything your salon does — minus the drive"
          sub="Six ways to glow, all delivered to your door by one trusted team."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <div
              key={s.name}
              className="group rounded-3xl border border-espresso-900/8 bg-white p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-rose-500/30 hover:shadow-lg hover:shadow-rose-600/10"
            >
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-blush-100 text-rose-600 transition-colors group-hover:bg-rose-600 group-hover:text-white">
                <ServiceIcon name={s.name} className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold text-espresso-900">{s.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-espresso-600">{s.blurb}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- Services & Pricing ------------------------- */

function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Services & Pricing"
          title="Simple, transparent pricing"
          sub="Starting prices for single services, plus packages that bundle the glow — for you or your whole crew."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {/* Single services */}
          <div className="rounded-3xl border border-espresso-900/8 bg-white p-7 shadow-sm sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-2xl bg-blush-100 text-rose-600">
                  <ServiceIcon name="sparkle" className="h-5 w-5" />
                </span>
                <h3 className="font-display text-xl font-semibold text-espresso-900">Single services</h3>
              </div>
              <span className="shrink-0 rounded-full border border-rose-500/25 bg-blush-100 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-rose-700">
                Starting at
              </span>
            </div>
            <ul className="mt-6 divide-y divide-espresso-900/6">
              {SINGLE_SERVICES.map((s) => (
                <li key={s.name} className="py-3">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-[15px] font-medium text-espresso-800">{s.name}</span>
                    <span className="font-display text-lg font-semibold text-rose-600">{s.price}</span>
                  </div>
                  <a
                    href={s.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-rose-600 px-4 py-2 text-xs font-semibold text-white shadow-sm shadow-rose-600/25 transition-all hover:-translate-y-0.5 hover:bg-rose-700"
                  >
                    Book &amp; pay
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Packages */}
          <div className="relative overflow-hidden rounded-3xl bg-espresso-900 p-7 text-cream-50 shadow-sm sm:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(32rem_18rem_at_95%_-10%,rgba(196,112,117,0.28),transparent)]"
            />
            <div className="relative flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-2xl border border-rose-400/40 bg-espresso-800 text-rose-400">
                <ServiceIcon name="gift" className="h-5 w-5" />
              </span>
              <h3 className="font-display text-xl font-semibold">Packages</h3>
            </div>
            <ul className="relative mt-6 divide-y divide-cream-100/10">
              {PACKAGES.map((p) => (
                <li key={p.name} className="py-3">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-[15px] font-medium text-cream-100/90">{p.name}</span>
                    <span className="font-display text-lg font-semibold text-rose-400">{p.price}</span>
                  </div>
                  {p.link ? (
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-rose-600 px-4 py-2 text-xs font-semibold text-white shadow-sm shadow-rose-600/25 transition-all hover:-translate-y-0.5 hover:bg-rose-500"
                    >
                      Book &amp; pay
                    </a>
                  ) : (
                    <a
                      href="#book"
                      className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-rose-600 px-4 py-2 text-xs font-semibold text-white shadow-sm shadow-rose-600/25 transition-all hover:-translate-y-0.5 hover:bg-rose-500"
                    >
                      Get a quote
                    </a>
                  )}
                </li>
              ))}
            </ul>
            <p className="relative mt-5 text-xs leading-relaxed text-cream-100/55">
              Bridal Day-of varies with the details of your day — your exact quote is confirmed when you book.
            </p>
          </div>
        </div>

        {/* Travel fee note */}
        <p className="mx-auto mt-8 flex max-w-2xl items-start justify-center gap-2.5 px-2 text-center text-sm leading-relaxed text-espresso-600">
          <ServiceIcon name="pin" className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
          <span>
            Mobile convenience fee is included within the local service area; an additional travel fee
            applies outside it.
          </span>
        </p>
        <p className="mx-auto mt-4 max-w-2xl px-2 text-center text-sm leading-relaxed text-espresso-600">
          Pay online to reserve — after checkout we'll email you to confirm your appointment details.
        </p>

        {/* Events & groups */}
        <div className="mt-16 rounded-[2.5rem] border border-rose-500/15 bg-gradient-to-b from-blush-100/70 to-blush-100/30 p-7 sm:p-10 lg:p-14">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-rose-600">
              Events &amp; groups
            </p>
            <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-espresso-900 sm:text-3xl">
              The whole crew, one visit
            </h3>
            <p className="mt-3 text-base leading-relaxed text-espresso-600">
              Girls' nights, bridal parties, and hotel glam — one booking, everyone ready. Example
              totals, from the starting prices above.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {GROUP_EXAMPLES.map((g) => (
              <div
                key={g.title}
                className="flex flex-col rounded-3xl border border-espresso-900/8 bg-white p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-rose-500/30 hover:shadow-lg hover:shadow-rose-600/10"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-blush-100 text-rose-600">
                    <ServiceIcon name={g.icon} className="h-6 w-6" />
                  </span>
                  <span className="rounded-full border border-espresso-900/10 bg-cream-100 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-espresso-500">
                    Example
                  </span>
                </div>
                <h4 className="mt-5 font-display text-xl font-semibold text-espresso-900">{g.title}</h4>
                <p className="mt-2.5 font-display text-lg leading-snug text-espresso-800">
                  {g.math}
                  <span className="text-rose-600">{g.total}</span>
                </p>
                <p className="mt-2 flex-1 text-[15px] leading-relaxed text-espresso-600">{g.copy}</p>
                {g.payLink ? (
                  <div className="mt-5">
                    <a
                      href={g.payLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-rose-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-rose-600/25 transition-all hover:-translate-y-0.5 hover:bg-rose-700"
                    >
                      Book &amp; pay — $225/person
                    </a>
                  </div>
                ) : (
                  <a
                    href="#book"
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-rose-700 transition-colors hover:text-rose-800"
                  >
                    Book now
                    <span aria-hidden="true">→</span>
                  </a>
                )}
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-xs leading-relaxed text-espresso-500">
            Example totals are based on the starting prices listed above — shown as examples, not
            guarantees. Your group's exact quote is confirmed when you book.
          </p>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------- How it works ---------------------------- */

function HowItWorks() {
  return (
    <section id="how" className="relative scroll-mt-24 overflow-hidden bg-espresso-900 py-20 text-cream-50 sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(46rem_26rem_at_50%_-12%,rgba(196,112,117,0.28),transparent)]"
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="How it works"
          title="Three steps to your glow"
          sub="Booking is the whole point — no calls, no waiting rooms, no running late."
          dark
        />
        <div className="mt-14 grid gap-10 sm:gap-8 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <div key={step.title} className="relative text-center md:px-4">
              {i < STEPS.length - 1 ? (
                <div
                  aria-hidden="true"
                  className="absolute left-[calc(50%+3.5rem)] top-8 hidden h-px w-[calc(100%-7rem)] bg-gradient-to-r from-rose-500/50 to-transparent md:block"
                />
              ) : null}
              <span className="relative mx-auto grid h-16 w-16 place-items-center rounded-full border border-rose-400/40 bg-espresso-800 font-display text-2xl font-semibold text-rose-400 shadow-inner">
                {i + 1}
              </span>
              <h3 className="mt-6 font-display text-xl font-semibold">{step.title}</h3>
              <p className="mx-auto mt-2.5 max-w-xs text-[15px] leading-relaxed text-cream-100/70">
                {step.blurb}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------- Who it's for ---------------------------- */

function WhoItsFor() {
  return (
    <section id="who" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Made for your life"
          title="Beauty that fits around you"
          sub="However your day runs, there's a Glow & Go visit that runs with it."
        />
        <div className="mt-14 grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="relative order-2 lg:order-1">
            <div
              aria-hidden="true"
              className="absolute -left-5 -top-5 -z-10 h-36 w-36 rounded-full bg-gold-400/20 blur-2xl"
            />
            <div className="overflow-hidden rounded-[2rem] border border-white/60 shadow-2xl shadow-espresso-900/20 ring-1 ring-espresso-900/10">
              <img
                src={eventImg}
                alt="A bride getting her hair styled at a bright event venue while bridesmaids gather nearby"
                className="aspect-[4/5] w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-espresso-900/85 px-5 py-4 text-cream-50 backdrop-blur sm:left-8 sm:right-auto sm:max-w-xs">
              <p className="font-display text-lg font-semibold">Weddings &amp; events</p>
              <p className="mt-1 text-sm text-cream-100/75">
                We travel to you and your venue — one team, whole crew styled.
              </p>
            </div>
          </div>
          <div className="order-1 space-y-6 lg:order-2">
            {AUDIENCES.map((a) => (
              <div
                key={a.title}
                className="flex gap-5 rounded-3xl border border-espresso-900/8 bg-white p-6 shadow-sm transition-all hover:border-rose-500/30 hover:shadow-md"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-blush-100 text-rose-600">
                  <ServiceIcon name={a.icon} className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-espresso-900">{a.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-espresso-600">{a.blurb}</p>
                </div>
              </div>
            ))}
            <a
              href="#book"
              className="inline-flex items-center gap-2 rounded-full border border-espresso-900/15 px-6 py-3 text-sm font-semibold text-espresso-800 transition-colors hover:border-rose-500/40 hover:text-rose-700"
            >
              Tell us about your day
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------- Local SEO + FAQ ------------------------------ */

/* SEO handoff §2 — local section (between WhoItsFor and Booking) with the FAQ beside it. */

function LocalSeo() {
  return (
    <section id="local" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          {/* Local copy */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-rose-600">
              Serving Camarillo
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Mobile beauty in Camarillo
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-espresso-600">
              <p>
                Mobile beauty in Camarillo — hair, makeup, nails, brows, and at-home blowouts
                delivered to your home, office, or event venue. You book and pay online; we bring
                the whole salon to you.
              </p>
              <p>
                Searching for mobile makeup in Camarillo, a mobile hair stylist near you, or a
                mobile nail service that comes to your door? Single services start at $45, and
                packages start at $150 — girls' nights, bridal parties, and hotel room glam are
                all one booking.
              </p>
              <p>
                Based in Camarillo and serving the surrounding areas — we travel up to 500 miles
                for events and destination glam. The mobile convenience fee is included within the
                local service area; an additional travel fee applies outside it.
              </p>
            </div>
            <a
              href="#book"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-rose-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-rose-600/25 transition-all hover:-translate-y-0.5 hover:bg-rose-700"
            >
              Book your appointment
              <span aria-hidden="true">→</span>
            </a>
          </div>

          {/* FAQ */}
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-espresso-900 sm:text-3xl">
              Frequently asked questions
            </h2>
            <div className="mt-6 space-y-3">
              {FAQS.map((faq) => (
                <details
                  key={faq.q}
                  className="group rounded-2xl border border-espresso-900/8 bg-white p-5 shadow-sm transition-colors open:border-rose-500/30"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
                    <h3 className="font-display text-lg font-semibold text-espresso-900">{faq.q}</h3>
                    <span
                      aria-hidden="true"
                      className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-blush-100 text-lg font-medium leading-none text-rose-600 transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-[15px] leading-relaxed text-espresso-600">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------- Booking -------------------------------- */

type FormValues = {
  name: string;
  phone: string;
  email: string;
  service: string;
  preferred_time: string;
  location: string;
  notes: string;
};

const EMPTY_FORM: FormValues = {
  name: "",
  phone: "",
  email: "",
  service: "",
  preferred_time: "",
  location: "",
  notes: "",
};

type SubmitState =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success" }
  | { kind: "error"; message: string };

function validate(values: FormValues): Partial<Record<keyof FormValues, string>> {
  const errors: Partial<Record<keyof FormValues, string>> = {};
  if (!values.name.trim()) errors.name = "Please tell us your name.";
  if (!values.phone.trim()) {
    errors.phone = "Please add a phone number.";
  } else if (values.phone.replace(/\D/g, "").length < 7) {
    errors.phone = "That phone number doesn't look complete.";
  }
  if (!values.email.trim()) {
    errors.email = "Please add your email.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (!values.service) errors.service = "Please pick a service.";
  if (!values.preferred_time) errors.preferred_time = "Please pick a preferred date and time.";
  if (!values.location.trim()) errors.location = "Where should we come to you?";
  return errors;
}

const inputClass =
  "w-full rounded-xl border border-espresso-900/15 bg-white px-4 py-3 text-[15px] text-espresso-900 placeholder:text-espresso-500/60 shadow-sm outline-none transition focus:border-rose-500 focus:ring-4 focus:ring-rose-500/15";

function Booking() {
  const [values, setValues] = useState<FormValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [state, setState] = useState<SubmitState>({ kind: "idle" });
  // SEO handoff §6: capture ?utm_source=… from the URL once, at mount, and send
  // it with the inquiry so channel links (IG/TikTok/GBP/YouTube) can be attributed.
  const [utmSource] = useState(
    () =>
      typeof window !== "undefined"
        ? (new URLSearchParams(window.location.search).get("utm_source") ?? "")
        : ""
  );

  function setField(field: keyof FormValues, value: string) {
    setValues((v) => ({ ...v, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setState({ kind: "submitting" });
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, utm_source: utmSource || undefined }),
      });
      let data: { ok?: boolean } = {};
      try {
        data = (await res.json()) as { ok?: boolean };
      } catch {
        data = {};
      }
      if (res.ok && data.ok) {
        setState({ kind: "success" });
        setValues(EMPTY_FORM);
      } else if (res.status === 503) {
        setState({
          kind: "error",
          message:
            "We can't receive bookings just yet — our booking system is being set up. Please try again soon.",
        });
      } else {
        setState({
          kind: "error",
          message: "Something went wrong sending your request. Please try again.",
        });
      }
    } catch {
      setState({
        kind: "error",
        message: "Something went wrong sending your request. Please check your connection and try again.",
      });
    }
  }

  return (
    <section id="book" className="relative scroll-mt-24 overflow-hidden bg-cream-100 py-20 sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(50rem_28rem_at_15%_-10%,rgba(196,112,117,0.12),transparent)]"
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Book"
          title="Ready when you are"
          sub="Tell us what you need and where you'll be — we'll be in touch to confirm your appointment."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          {/* Info panel */}
          <div className="rounded-3xl bg-espresso-900 p-8 text-cream-50 sm:p-10">
            <h3 className="font-display text-2xl font-semibold">What happens next</h3>
            <ol className="mt-7 space-y-6">
              {[
                "We receive your request and review the details.",
                "We confirm your service, time, and place — and answer any questions.",
                "Your stylist arrives ready to work. You relax and glow.",
              ].map((text, i) => (
                <li key={text} className="flex gap-4">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-rose-400/40 bg-espresso-800 font-display text-sm font-semibold text-rose-400">
                    {i + 1}
                  </span>
                  <p className="text-[15px] leading-relaxed text-cream-100/85">{text}</p>
                </li>
              ))}
            </ol>
            <div className="mt-9 rounded-2xl border border-rose-400/25 bg-espresso-800/70 p-5">
              <p className="flex items-start gap-3 text-sm leading-relaxed text-cream-100/85">
                <ServiceIcon name="sparkle" className="mt-0.5 h-4.5 w-4.5 shrink-0 text-rose-400" />
                <span>
                  No payment is needed to book — we'll confirm availability and pricing with you
                  before anything else.
                </span>
              </p>
            </div>
            <p className="mt-7 text-sm text-cream-100/60">
              Have questions? Add them to the notes — we'll cover everything when we reach out.
            </p>
          </div>

          {/* Form */}
          <div className="rounded-3xl border border-espresso-900/8 bg-white p-7 shadow-xl shadow-espresso-900/8 sm:p-10">
            {state.kind === "success" ? (
              <div className="flex h-full flex-col items-center justify-center py-14 text-center">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-blush-100 text-rose-600">
                  <ServiceIcon name="check" className="h-8 w-8" />
                </span>
                <h3 className="mt-6 font-display text-2xl font-semibold text-espresso-900">
                  Request received!
                </h3>
                <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-espresso-600">
                  Thanks — your booking request is in. We'll be in touch shortly to confirm your
                  service, time, and place.
                </p>
                <button
                  type="button"
                  onClick={() => setState({ kind: "idle" })}
                  className="mt-8 rounded-full border border-espresso-900/15 px-6 py-2.5 text-sm font-semibold text-espresso-800 transition-colors hover:border-rose-500/40 hover:text-rose-700"
                >
                  Send another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="f-name" className="mb-1.5 block text-sm font-semibold text-espresso-800">
                      Name
                    </label>
                    <input
                      id="f-name"
                      type="text"
                      autoComplete="name"
                      placeholder="Your name"
                      value={values.name}
                      onChange={(e) => setField("name", e.target.value)}
                      className={inputClass}
                      aria-invalid={!!errors.name}
                    />
                    {errors.name ? <p className="mt-1.5 text-sm text-rose-700">{errors.name}</p> : null}
                  </div>
                  <div>
                    <label htmlFor="f-phone" className="mb-1.5 block text-sm font-semibold text-espresso-800">
                      Phone
                    </label>
                    <input
                      id="f-phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="(555) 123-4567"
                      value={values.phone}
                      onChange={(e) => setField("phone", e.target.value)}
                      className={inputClass}
                      aria-invalid={!!errors.phone}
                    />
                    {errors.phone ? <p className="mt-1.5 text-sm text-rose-700">{errors.phone}</p> : null}
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="f-email" className="mb-1.5 block text-sm font-semibold text-espresso-800">
                      Email
                    </label>
                    <input
                      id="f-email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={values.email}
                      onChange={(e) => setField("email", e.target.value)}
                      className={inputClass}
                      aria-invalid={!!errors.email}
                    />
                    {errors.email ? <p className="mt-1.5 text-sm text-rose-700">{errors.email}</p> : null}
                  </div>
                  <div>
                    <label htmlFor="f-service" className="mb-1.5 block text-sm font-semibold text-espresso-800">
                      Service
                    </label>
                    <select
                      id="f-service"
                      value={values.service}
                      onChange={(e) => setField("service", e.target.value)}
                      className={`${inputClass} ${values.service ? "" : "text-espresso-500/70"}`}
                      aria-invalid={!!errors.service}
                    >
                      <option value="" disabled>
                        Pick a service…
                      </option>
                      {SERVICE_OPTIONS.map((s) => (
                        <option key={s} value={s} className="text-espresso-900">
                          {s}
                        </option>
                      ))}
                    </select>
                    {errors.service ? <p className="mt-1.5 text-sm text-rose-700">{errors.service}</p> : null}
                  </div>
                  <div>
                    <label htmlFor="f-time" className="mb-1.5 block text-sm font-semibold text-espresso-800">
                      Preferred date &amp; time
                    </label>
                    <input
                      id="f-time"
                      type="datetime-local"
                      value={values.preferred_time}
                      onChange={(e) => setField("preferred_time", e.target.value)}
                      className={inputClass}
                      aria-invalid={!!errors.preferred_time}
                    />
                    {errors.preferred_time ? (
                      <p className="mt-1.5 text-sm text-rose-700">{errors.preferred_time}</p>
                    ) : null}
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="f-location" className="mb-1.5 block text-sm font-semibold text-espresso-800">
                      Location
                    </label>
                    <input
                      id="f-location"
                      type="text"
                      autoComplete="street-address"
                      placeholder="Address or city — home, office, or venue"
                      value={values.location}
                      onChange={(e) => setField("location", e.target.value)}
                      className={inputClass}
                      aria-invalid={!!errors.location}
                    />
                    {errors.location ? <p className="mt-1.5 text-sm text-rose-700">{errors.location}</p> : null}
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="f-notes" className="mb-1.5 block text-sm font-semibold text-espresso-800">
                      Notes <span className="font-normal text-espresso-500">(optional)</span>
                    </label>
                    <textarea
                      id="f-notes"
                      rows={3}
                      placeholder="Anything we should know — style preferences, event details, questions…"
                      value={values.notes}
                      onChange={(e) => setField("notes", e.target.value)}
                      className={`${inputClass} resize-none`}
                    />
                  </div>
                </div>

                {state.kind === "error" ? (
                  <div className="mt-5 rounded-xl border border-rose-500/30 bg-blush-100 px-4 py-3 text-sm font-medium text-rose-800" role="alert">
                    {state.message}
                  </div>
                ) : null}

                <button
                  type="submit"
                  disabled={state.kind === "submitting"}
                  className="mt-7 w-full rounded-full bg-rose-600 px-7 py-4 text-base font-semibold text-white shadow-lg shadow-rose-600/25 transition-all hover:-translate-y-0.5 hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                >
                  {state.kind === "submitting" ? "Sending request…" : "Request my appointment"}
                </button>
                <p className="mt-4 text-center text-xs leading-relaxed text-espresso-500">
                  Submitting this form sends a booking request — we'll confirm availability by
                  email or phone before your appointment is set.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------- Footer -------------------------------- */

function Footer() {
  return (
    <footer className="bg-espresso-950 py-14 text-cream-100">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <div>
            <p className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-rose-400 to-rose-700 font-display text-lg font-bold text-cream-50">
                G
              </span>
              <span className="font-display text-xl font-semibold">Glow &amp; Go</span>
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-cream-100/60">
              Salon-quality beauty, at your door — hair, nails, makeup, brows, blowouts, and event
              prep, wherever you are.
            </p>
          </div>
          <div className="max-w-xs rounded-2xl border border-cream-100/10 bg-espresso-900/60 px-5 py-4">
            <p className="flex items-center gap-2 text-sm font-medium">
              <ServiceIcon name="sparkle" className="h-4 w-4 text-rose-400" />
              Bookings via the form above
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-cream-100/55">
              Send a request and we'll be in touch to confirm your appointment.
            </p>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-cream-100/10 pt-6 text-xs text-cream-100/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Glow &amp; Go. All rights reserved.</p>
          <p>Mobile beauty · Home · Office · Event venues</p>
        </div>
      </div>
    </footer>
  );
}

/* ----------------------------------- Page --------------------------------- */

function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Pricing />
        <HowItWorks />
        <WhoItsFor />
        <LocalSeo />
        <Booking />
      </main>
      <Footer />
    </>
  );
}
