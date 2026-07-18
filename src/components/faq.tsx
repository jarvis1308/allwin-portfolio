"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import { Reveal } from "./reveal";

const FAQS = [
  {
    q: "How do I book a consultation?",
    a: "Use the form below, or call or email the chamber directly. You will receive a response within one working day with available slots. Consultations are held in person at the chamber or over a video call.",
  },
  {
    q: "What should I bring to the first meeting?",
    a: "Every document connected to the matter — notices, FIR copies, agreements, correspondence, court papers — even if you are unsure whether it is relevant. A short written timeline of events, prepared in your own words, is also enormously helpful.",
  },
  {
    q: "Is my consultation confidential?",
    a: "Completely. Everything you share is protected by advocate–client privilege from the very first conversation, whether or not you ultimately engage the chamber.",
  },
  {
    q: "How are fees structured?",
    a: "Fees are discussed transparently at the first consultation and confirmed in writing. Depending on the matter, they may be structured per hearing, per stage, or as a fixed engagement — with no hidden additions.",
  },
  {
    q: "Do you take up matters outside Mumbai?",
    a: "The practice is centred on Mumbai and Maharashtra. For matters elsewhere, the chamber can appear where feasible or connect you with trusted counsel in the relevant jurisdiction.",
  },
  {
    q: "Someone I know has just been arrested. What do I do?",
    a: "Act quickly: note where the person is being held, do not sign or agree to anything on their behalf, and contact a lawyer immediately. Timely legal representation at the remand stage can materially change the course of the case.",
  },
];

function FaqItem({
  q,
  a,
  open,
  onToggle,
  index,
}: {
  q: string;
  a: string;
  open: boolean;
  onToggle: () => void;
  index: number;
}) {
  const reduce = useReducedMotion();
  return (
    <div className="border-b border-paper-3">
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={`faq-panel-${index}`}
          className="flex w-full items-center justify-between gap-6 py-5 text-left"
        >
          <span className="text-[17px] font-medium text-slate-950">{q}</span>
          <motion.span
            animate={{ rotate: open ? 45 : 0 }}
            transition={{ duration: 0.2 }}
            className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-colors ${
              open
                ? "border-brass-500 bg-brass-500 text-ink-950"
                : "border-paper-3 text-slate-500"
            }`}
          >
            <Plus size={16} aria-hidden="true" />
          </motion.span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`faq-panel-${index}`}
            initial={reduce ? undefined : { height: 0, opacity: 0 }}
            animate={reduce ? undefined : { height: "auto", opacity: 1 }}
            exit={reduce ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="max-w-[65ch] pb-6 text-[15px] leading-relaxed text-slate-700">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="bg-paper py-20 md:py-28 lg:py-32">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center">
          <Reveal as="p" className="text-xs font-medium uppercase tracking-[0.28em] text-brass-600">
            Common Questions
          </Reveal>
          <Reveal as="h2" delay={0.05} className="mt-4 font-display text-3xl tracking-[-0.02em] text-slate-950 sm:text-4xl">
            Before you reach out
          </Reveal>
        </div>
        <Reveal delay={0.1} className="mt-12 border-t border-paper-3">
          {FAQS.map((f, i) => (
            <FaqItem
              key={f.q}
              q={f.q}
              a={f.a}
              index={i}
              open={open === i}
              onToggle={() => setOpen(open === i ? null : i)}
            />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
