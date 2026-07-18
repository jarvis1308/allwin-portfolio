"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Clock, Mail, MapPin, Phone } from "lucide-react";
import { Reveal } from "./reveal";

const NEXT_STEPS = [
  "Your enquiry is reviewed personally, in confidence.",
  "You receive a response within one working day.",
  "A consultation is scheduled — at the chamber or by video call.",
];

export function Contact() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    if (!name || !email || !message) {
      setError("Please fill in your name, email and a brief message.");
      return;
    }
    setError(null);
    // Hook this up to your email service / backend of choice.
    setSent(true);
  }

  return (
    <section id="contact" className="bg-paper-2 py-20 md:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <Reveal as="p" className="text-xs font-medium uppercase tracking-[0.28em] text-brass-600">
            Contact the Chamber
          </Reveal>
          <Reveal as="h2" delay={0.05} className="mt-4 font-display text-3xl tracking-[-0.02em] text-slate-950 sm:text-4xl lg:text-5xl">
            Discuss your matter in confidence.
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-[3fr_2fr] lg:gap-16">
          {/* Form */}
          <Reveal delay={0.1}>
            <div className="rounded-xl border border-paper-3 bg-paper p-6 md:p-8">
              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex min-h-[380px] flex-col items-center justify-center text-center"
                  >
                    <span className="grid h-14 w-14 place-items-center rounded-full bg-brass-500/15 text-brass-600">
                      <CheckCircle2 size={28} aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-display text-2xl text-slate-950">
                      Enquiry received
                    </h3>
                    <p className="mt-2 max-w-sm text-[15px] text-slate-700">
                      Thank you. The chamber will respond within one working
                      day. For urgent matters, please call directly.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    exit={{ opacity: 0, y: -8 }}
                    onSubmit={onSubmit}
                    noValidate
                    className="space-y-5"
                  >
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-950">
                          Full name
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          required
                          className="h-11 w-full rounded-md border border-paper-3 bg-paper px-3 text-sm text-slate-950 placeholder:text-slate-500 focus:border-brass-500 focus:outline-none focus:ring-2 focus:ring-brass-500/30"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-950">
                          Email
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          required
                          className="h-11 w-full rounded-md border border-paper-3 bg-paper px-3 text-sm text-slate-950 placeholder:text-slate-500 focus:border-brass-500 focus:outline-none focus:ring-2 focus:ring-brass-500/30"
                          placeholder="you@example.com"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="phone" className="mb-2 block text-sm font-medium text-slate-950">
                          Phone <span className="font-normal text-slate-500">(optional)</span>
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          className="h-11 w-full rounded-md border border-paper-3 bg-paper px-3 text-sm text-slate-950 placeholder:text-slate-500 focus:border-brass-500 focus:outline-none focus:ring-2 focus:ring-brass-500/30"
                          placeholder="+91"
                        />
                      </div>
                      <div>
                        <label htmlFor="matter" className="mb-2 block text-sm font-medium text-slate-950">
                          Nature of matter
                        </label>
                        <select
                          id="matter"
                          name="matter"
                          className="h-11 w-full rounded-md border border-paper-3 bg-paper px-3 text-sm text-slate-950 focus:border-brass-500 focus:outline-none focus:ring-2 focus:ring-brass-500/30"
                          defaultValue="Criminal defence"
                        >
                          <option>Criminal defence</option>
                          <option>Bail / anticipatory bail</option>
                          <option>Corporate / contracts</option>
                          <option>Arbitration / commercial dispute</option>
                          <option>Cheque bounce (NI Act)</option>
                          <option>Other</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label htmlFor="message" className="mb-2 block text-sm font-medium text-slate-950">
                        Brief description
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        required
                        className="w-full rounded-md border border-paper-3 bg-paper px-3 py-2.5 text-sm text-slate-950 placeholder:text-slate-500 focus:border-brass-500 focus:outline-none focus:ring-2 focus:ring-brass-500/30"
                        placeholder="A short outline of the matter. Please avoid sharing highly sensitive details until the consultation."
                      />
                    </div>
                    {error && (
                      <p role="alert" className="text-sm text-red-700">
                        {error}
                      </p>
                    )}
                    <button
                      type="submit"
                      className="h-11 w-full rounded-md bg-brass-500 px-6 text-sm font-medium text-ink-950 transition-all duration-150 hover:bg-brass-400 hover:scale-[1.01] active:scale-[0.99] sm:w-auto"
                    >
                      Send Enquiry
                    </button>
                    <p className="text-xs leading-relaxed text-slate-500">
                      Submitting this form does not create an advocate–client
                      relationship. Please do not send confidential information
                      until an engagement is confirmed.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>

          {/* Chamber info */}
          <div className="space-y-8">
            <Reveal delay={0.15}>
              <div className="rounded-xl bg-ink-950 p-6 text-paper md:p-8">
                <h3 className="font-display text-xl">Chamber Details</h3>
                <ul className="mt-6 space-y-5 text-[15px]">
                  <li className="flex gap-3.5">
                    <MapPin size={18} className="mt-0.5 shrink-0 text-brass-400" aria-hidden="true" />
                    <span className="text-paper/75">
                      Chamber No. — , —
                      <br />
                      Fort, Mumbai — 400 001, Maharashtra
                      <br />
                      <span className="text-xs text-paper/40">(placeholder — update address)</span>
                    </span>
                  </li>
                  <li className="flex gap-3.5">
                    <Phone size={18} className="mt-0.5 shrink-0 text-brass-400" aria-hidden="true" />
                    <a href="tel:+919800000000" className="text-paper/75 hover:text-paper">
                      +91 98XXX XXXXX{" "}
                      <span className="text-xs text-paper/40">(placeholder)</span>
                    </a>
                  </li>
                  <li className="flex gap-3.5">
                    <Mail size={18} className="mt-0.5 shrink-0 text-brass-400" aria-hidden="true" />
                    <a
                      href="mailto:chambers@alwinsrisundar.in"
                      className="text-paper/75 hover:text-paper"
                    >
                      chambers@alwinsrisundar.in{" "}
                      <span className="text-xs text-paper/40">(placeholder)</span>
                    </a>
                  </li>
                  <li className="flex gap-3.5">
                    <Clock size={18} className="mt-0.5 shrink-0 text-brass-400" aria-hidden="true" />
                    <span className="text-paper/75">
                      Mon – Sat · 10:00 – 19:00 IST
                      <br />
                      Urgent criminal matters: by phone, any hour.
                    </span>
                  </li>
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="rounded-xl border border-paper-3 bg-paper p-6 md:p-8">
                <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-950">
                  What happens next
                </h3>
                <ol className="mt-5 space-y-4">
                  {NEXT_STEPS.map((s, i) => (
                    <li key={s} className="flex gap-4 text-[15px] text-slate-700">
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brass-500/10 text-xs font-semibold text-brass-600">
                        {i + 1}
                      </span>
                      {s}
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
