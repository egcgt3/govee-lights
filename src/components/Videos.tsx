import { videos } from "@/lib/videos";

export function Videos() {
  return (
    <section id="videos" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold tracking-widest text-[#9f7ff0] uppercase">
            Real installs
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            See the lights in action
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">
            Short clips from homes we&apos;ve lit up, from rainbow scenes to
            holiday colors to classic warm white.
          </p>
        </div>

        <ul className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
          {videos.map((v, i) => (
            <li
              key={v.slug}
              className={`group overflow-hidden rounded-3xl bg-ink shadow-lg ring-4 ${
                ["ring-pink", "ring-lavender", "ring-mint", "ring-peach"][i % 4]
              }`}
            >
              <div className="relative aspect-[9/16]">
                <video
                  className="absolute inset-0 size-full object-cover"
                  src={`/videos/${v.slug}.mp4`}
                  poster={`/videos/${v.slug}.jpg`}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label={v.caption}
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 via-ink/40 to-transparent p-4 pt-16">
                  <p className="font-display text-lg font-semibold text-white">
                    {v.title}
                  </p>
                  <p className="mt-0.5 text-xs leading-snug text-white/75">
                    {v.caption}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
