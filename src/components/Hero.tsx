import { HeroArt } from "./HeroArt";
import { LightStrip } from "./LightStrip";

const badges = ["App & voice control", "16M+ colors", "Weatherproof install", "Clean, hidden wiring"];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-pink-soft via-lavender-soft to-sky-soft" />
      <div className="absolute -left-24 top-20 -z-10 size-72 rounded-full bg-peach/50 blur-3xl" />
      <div className="absolute -right-16 bottom-0 -z-10 size-80 rounded-full bg-mint/60 blur-3xl" />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:py-24">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-1.5 text-sm font-semibold text-ink-soft shadow-sm">
            <span className="size-2 rounded-full bg-mint shadow-[0_0_8px_2px_#b9f3e4]" />
            Govee outdoor lights · installed for you
          </p>
          <h1 className="mt-6 font-display text-4xl leading-[1.1] font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Light up your home for{" "}
            <span className="bg-gradient-to-r from-[#e88bb4] via-[#9f7ff0] to-[#6fb4f0] bg-clip-text text-transparent">
              every season
            </span>
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink-soft">
            We design and install Govee permanent and outdoor smart lights on
            your roofline, yard and pathways. Change colors from your phone —
            holidays, game day or a calm warm white every night. No ladders,
            no tangled strands.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="rounded-full bg-ink px-7 py-3.5 font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
            >
              Get a free quote
            </a>
            <a
              href="#gallery"
              className="rounded-full border border-ink/15 bg-white/70 px-7 py-3.5 font-semibold transition hover:bg-white"
            >
              See our work
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap gap-2">
            {badges.map((b) => (
              <li
                key={b}
                className="rounded-full bg-white/60 px-3 py-1 text-xs font-semibold text-ink-soft"
              >
                ✓ {b}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-2xl ring-8 ring-white/70 sm:aspect-[4/4]">
            {/*
              To use a photo of your own install instead:
              import Image from "next/image" and images from "@/lib/images", then
              <Image src={images.hero.src} alt={images.hero.alt} fill priority
                sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            */}
            <HeroArt className="absolute inset-0 size-full" />
          </div>
          <div className="absolute -bottom-6 left-6 right-6 rounded-2xl bg-white/90 px-5 py-4 shadow-xl backdrop-blur">
            <LightStrip count={16} />
            <p className="mt-3 text-center text-sm font-semibold text-ink-soft">
              One tap · a new look for your home
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
