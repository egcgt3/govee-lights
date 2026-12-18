"use client";

import { useActionState } from "react";
import { submitContact } from "@/app/actions/contact";
import {
  homeTypeOptions,
  serviceOptions,
  type ContactState,
} from "@/lib/contact";

const initialState: ContactState = { status: "idle" };

const inputBase =
  "mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-ink placeholder:text-ink-soft/50 outline-none transition focus:border-lavender focus:ring-4 focus:ring-lavender/30";

function cls(hasError?: string) {
  return `${inputBase} ${hasError ? "border-[#f19ab4]" : "border-ink/10"}`;
}

function ErrorText({ id, msg }: { id: string; msg?: string }) {
  if (!msg) return null;
  return (
    <p id={id} className="mt-1 text-sm font-medium text-[#c2477a]">
      {msg}
    </p>
  );
}

export function ContactForm() {
  const [state, formAction, pending] = useActionState(
    submitContact,
    initialState,
  );

  if (state.status === "success") {
    return (
      <div
        role="status"
        className="flex h-full flex-col items-center justify-center rounded-3xl bg-mint-soft p-10 text-center"
      >
        <span className="grid size-16 place-items-center rounded-full bg-mint text-3xl">
          ✓
        </span>
        <h3 className="mt-5 font-display text-2xl font-semibold">
          Request received
        </h3>
        <p className="mt-2 max-w-sm text-ink-soft">{state.message}</p>
      </div>
    );
  }

  const e = state.errors ?? {};
  const v = state.values;

  return (
    <form action={formAction} noValidate className="space-y-5">
      {state.status === "error" && state.message && (
        <p
          role="alert"
          className="rounded-xl bg-pink-soft px-4 py-3 text-sm font-semibold text-[#c2477a]"
        >
          {state.message}
        </p>
      )}

      {/* Honeypot (hidden from people) */}
      <div className="hidden" aria-hidden="true">
        <label>
          Company
          <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-semibold">
            Full name *
          </label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            required
            defaultValue={v?.name}
            aria-invalid={!!e.name}
            aria-describedby={e.name ? "name-error" : undefined}
            className={cls(e.name)}
            placeholder="Jane Doe"
          />
          <ErrorText id="name-error" msg={e.name} />
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-semibold">
            Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            defaultValue={v?.email}
            aria-invalid={!!e.email}
            aria-describedby={e.email ? "email-error" : undefined}
            className={cls(e.email)}
            placeholder="jane@email.com"
          />
          <ErrorText id="email-error" msg={e.email} />
        </div>
        <div>
          <label htmlFor="phone" className="text-sm font-semibold">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            defaultValue={v?.phone}
            aria-invalid={!!e.phone}
            aria-describedby={e.phone ? "phone-error" : undefined}
            className={cls(e.phone)}
            placeholder="(310) 555-0123"
          />
          <ErrorText id="phone-error" msg={e.phone} />
        </div>
        <div>
          <label htmlFor="city" className="text-sm font-semibold">
            City / ZIP
          </label>
          <input
            id="city"
            name="city"
            autoComplete="postal-code"
            defaultValue={v?.city}
            className={cls()}
            placeholder="Torrance, 90501"
          />
        </div>
        <div>
          <label htmlFor="service" className="text-sm font-semibold">
            I&apos;m interested in *
          </label>
          <select
            id="service"
            name="service"
            required
            defaultValue={v?.service ?? ""}
            aria-invalid={!!e.service}
            aria-describedby={e.service ? "service-error" : undefined}
            className={cls(e.service)}
          >
            <option value="" disabled>
              Choose one…
            </option>
            {serviceOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
          <ErrorText id="service-error" msg={e.service} />
        </div>
        <div>
          <label htmlFor="homeType" className="text-sm font-semibold">
            Home type
          </label>
          <select
            id="homeType"
            name="homeType"
            defaultValue={v?.homeType ?? ""}
            className={cls()}
          >
            <option value="">Select…</option>
            {homeTypeOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="text-sm font-semibold">
          Tell us about your project
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          defaultValue={v?.message}
          aria-invalid={!!e.message}
          aria-describedby={e.message ? "message-error" : undefined}
          className={cls(e.message)}
          placeholder="Front roofline and a few trees in the backyard. Want it ready before Christmas!"
        />
        <ErrorText id="message-error" msg={e.message} />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-full bg-gradient-to-r from-[#f3a6c8] via-[#b79cf6] to-[#8cc5f5] px-8 py-4 font-semibold text-ink shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-wait disabled:opacity-70"
      >
        {pending ? "Sending…" : "Request my free quote"}
      </button>
      <p className="text-center text-xs text-ink-soft">
        No spam, ever. We&apos;ll only use your info to reply to your request.
      </p>
    </form>
  );
}
