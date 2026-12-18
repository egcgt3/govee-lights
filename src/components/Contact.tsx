import { site } from "@/lib/site";
import { ContactForm } from "./ContactForm";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid overflow-hidden rounded-[2.5rem] bg-white shadow-xl ring-1 ring-black/5 lg:grid-cols-[1fr_1.4fr]">
          <div className="relative bg-gradient-to-br from-lavender via-pink to-peach p-10 sm:p-12">
            <p className="text-sm font-bold tracking-widest text-ink/60 uppercase">
              Contact us
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Let&apos;s make your home glow
            </h2>
            <p className="mt-4 leading-relaxed text-ink/75">
              Fill out the form for a free, no-pressure quote. We usually reply
              within one business day.
            </p>
            <dl className="mt-10 space-y-5">
              <div>
                <dt className="text-xs font-bold tracking-wider text-ink/50 uppercase">Call or text</dt>
                <dd className="mt-1 text-lg font-semibold">
                  <a href={site.phoneHref} className="hover:underline">{site.phone}</a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold tracking-wider text-ink/50 uppercase">Email</dt>
                <dd className="mt-1 text-lg font-semibold">
                  <a href={`mailto:${site.email}`} className="break-all hover:underline">{site.email}</a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold tracking-wider text-ink/50 uppercase">Service area</dt>
                <dd className="mt-1 font-semibold">{site.serviceArea}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold tracking-wider text-ink/50 uppercase">Hours</dt>
                <dd className="mt-1 font-semibold">{site.hours}</dd>
              </div>
            </dl>
          </div>
          <div className="p-8 sm:p-12">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
