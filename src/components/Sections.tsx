import Image from "next/image";
import { images } from "@/lib/images";
import { site } from "@/lib/site";
import { LightStrip } from "./LightStrip";

function SectionHeading({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-sm font-bold tracking-widest text-[#9f7ff0] uppercase">
        {eyebrow}
      </p>
      <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {intro && (
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">{intro}</p>
      )}
    </div>
  );
}

/* ---------------- Services ---------------- */

const services = [
  {
    title: "Permanent roofline lights",
    body: "Low-profile Govee permanent outdoor lights mounted along your eaves. Barely visible by day, stunning at night, up year-round.",
    image: images.services.permanent,
    tint: "bg-lavender-soft",
  },
  {
    title: "Outdoor string lights",
    body: "Smart string lights for patios, pergolas, trees and backyard parties — hung cleanly and set up in the Govee app.",
    image: images.services.string,
    tint: "bg-pink-soft",
  },
  {
    title: "Pathway & garden lights",
    body: "Light the way to your door and show off your landscaping with color-changing pathway and spot lights.",
    image: images.services.pathway,
    tint: "bg-mint-soft",
  },
  {
    title: "Wall & flood lights",
    body: "Bright, smart wall and flood lights for driveways and entries — schedules and motion-style scenes for extra security.",
    image: images.services.wall,
    tint: "bg-peach-soft",
  },
];

export function Services() {
  return (
    <section id="services" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="What we install"
          title="Smart lighting for every corner of your home"
          intro="You pick the look, we handle the measuring, mounting, wiring and app setup."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {services.map((s) => (
            <article
              key={s.title}
              className={`group overflow-hidden rounded-3xl ${s.tint} shadow-sm ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-xl`}
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={s.image.src}
                  alt={s.image.alt}
                  fill
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-7">
                <h3 className="font-display text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{s.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Occasions ---------------- */

const occasions = [
  { emoji: "🎄", label: "Christmas", bg: "bg-mint" },
  { emoji: "🎃", label: "Halloween", bg: "bg-peach" },
  { emoji: "🏈", label: "Game day", bg: "bg-sky" },
  { emoji: "💝", label: "Valentine's", bg: "bg-pink" },
  { emoji: "🎆", label: "July 4th", bg: "bg-lavender" },
  { emoji: "🎂", label: "Birthdays", bg: "bg-butter" },
];

export function Occasions() {
  return (
    <section className="bg-ink py-16 text-white">
      <div className="mx-auto max-w-6xl px-5">
        <LightStrip count={24} className="opacity-90" />
        <div className="mt-10 grid items-center gap-10 md:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">
              Install once. Celebrate all year.
            </h2>
            <p className="mt-4 leading-relaxed text-white/75">
              Save scenes for every holiday and switch with a tap, a schedule or
              your voice assistant. Warm white for everyday, team colors on
              Sunday.
            </p>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {occasions.map((o) => (
              <li
                key={o.label}
                className={`${o.bg} flex items-center gap-3 rounded-2xl px-4 py-4 font-semibold text-ink`}
              >
                <span className="text-2xl" aria-hidden="true">
                  {o.emoji}
                </span>
                {o.label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Why us ---------------- */

const reasons = [
  { title: "Clean, tidy installs", body: "Lights follow your roofline neatly with wiring tucked away and sealed connections.", color: "bg-pink" },
  { title: "Custom layout plan", body: "We measure your home and map out lights, controllers and power before we start.", color: "bg-lavender" },
  { title: "Full app setup", body: "We connect everything to Wi-Fi and the Govee app and set up your favorite scenes.", color: "bg-sky" },
  { title: "Local & responsive", body: `Serving ${site.serviceArea}. Questions after install? We're a call away.`, color: "bg-mint" },
];

export function WhyUs() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 md:grid-cols-2">
        <div className="relative">
          <div className="relative aspect-square overflow-hidden rounded-[2rem] shadow-xl">
            <Image
              src={images.about.src}
              alt={images.about.alt}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -right-4 -top-4 -z-10 size-full rounded-[2rem] bg-gradient-to-br from-peach to-pink" />
        </div>
        <div>
          <p className="text-sm font-bold tracking-widest text-[#9f7ff0] uppercase">
            Why choose us
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            The lights are smart. The install should be too.
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {reasons.map((r) => (
              <div key={r.title} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5">
                <span className={`block h-1.5 w-10 rounded-full ${r.color}`} />
                <h3 className="mt-4 font-semibold">{r.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{r.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Gallery ---------------- */

export function Gallery() {
  return (
    <section id="gallery" className="scroll-mt-20 bg-gradient-to-b from-lavender-soft to-cream py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="Gallery"
          title="Homes that glow"
          intro="A few looks to spark ideas for your own home."
        />
        <div className="mt-14 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {images.gallery.map((img, i) => (
            <div
              key={img.src}
              className={`relative mb-4 break-inside-avoid overflow-hidden rounded-3xl shadow-md ${
                i % 3 === 0 ? "aspect-[4/5]" : i % 3 === 1 ? "aspect-square" : "aspect-[4/3]"
              }`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition duration-500 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Process ---------------- */

const steps = [
  { n: "01", title: "Free consultation", body: "Tell us about your home and the look you want. We'll answer questions and give a quote.", bg: "bg-pink-soft" },
  { n: "02", title: "Measure & design", body: "We measure rooflines and paths and plan placement, controllers and power.", bg: "bg-lavender-soft" },
  { n: "03", title: "Professional install", body: "Our team mounts and wires everything cleanly, usually in a single day.", bg: "bg-sky-soft" },
  { n: "04", title: "Setup & enjoy", body: "We pair the app, set your favorite scenes and schedules, and show you how it all works.", bg: "bg-mint-soft" },
];

export function Process() {
  return (
    <section id="process" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="How it works"
          title="A simple, hassle-free process"
        />
        <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <li key={s.n} className={`rounded-3xl ${s.bg} p-7`}>
              <span className="font-display text-4xl font-semibold text-ink/25">{s.n}</span>
              <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */

const faqs = [
  {
    q: "Do I need to buy the lights myself?",
    a: "Either works. We can supply the Govee lights as part of your quote, or install lights you've already purchased.",
  },
  {
    q: "How long does installation take?",
    a: "Most single-family homes are done in one day. Larger homes or multi-product projects may take a little longer — we'll let you know up front.",
  },
  {
    q: "Will the lights be visible during the day?",
    a: "Permanent roofline lights sit low-profile under the eaves, so they blend in during the day and shine at night.",
  },
  {
    q: "Can I control the lights from my phone?",
    a: "Yes. Govee lights work with the Govee Home app, and many models also work with Alexa and Google Assistant. We'll set it all up for you.",
  },
  {
    q: "What areas do you serve?",
    a: `We currently serve ${site.serviceArea}. Not sure if you're in range? Send us a message.`,
  },
];

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-20 bg-peach-soft py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-5">
        <SectionHeading eyebrow="FAQ" title="Questions, answered" />
        <div className="mt-12 space-y-3">
          {faqs.map((f) => (
            <details
              key={f.q}
              className="group rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5 open:shadow-md"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                {f.q}
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-lavender-soft text-lg transition group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 leading-relaxed text-ink-soft">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Footer ---------------- */

export function Footer() {
  return (
    <footer className="bg-ink text-white/80">
      <div className="mx-auto max-w-6xl px-5 py-12">
        <LightStrip count={24} className="opacity-70" />
        <div className="mt-10 flex flex-col justify-between gap-8 md:flex-row">
          <div>
            <p className="font-display text-2xl font-semibold text-white">{site.name}</p>
            <p className="mt-2 max-w-sm text-sm">{site.tagline}. Serving {site.serviceArea}.</p>
          </div>
          <div className="text-sm">
            <p><a className="hover:text-white" href={site.phoneHref}>{site.phone}</a></p>
            <p className="mt-1"><a className="hover:text-white" href={`mailto:${site.email}`}>{site.email}</a></p>
            <p className="mt-1">{site.hours}</p>
          </div>
        </div>
        <p className="mt-10 border-t border-white/10 pt-6 text-xs text-white/50">
          © {site.name}. Independent installer — not affiliated with or endorsed
          by Govee. Govee is a trademark of its respective owner.
        </p>
      </div>
    </footer>
  );
}
