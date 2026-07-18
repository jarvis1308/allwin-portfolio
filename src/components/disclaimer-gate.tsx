"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

/**
 * Bar Council of India–style entry disclaimer, customary for Indian
 * advocates' websites. Acknowledgement is kept in memory for the visit.
 */
export function DisclaimerGate() {
  const [agreed, setAgreed] = useState(false);
  const reduce = useReducedMotion();

  return (
    <AnimatePresence>
      {!agreed && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="disclaimer-title"
          initial={reduce ? undefined : { opacity: 0 }}
          animate={reduce ? undefined : { opacity: 1 }}
          exit={reduce ? undefined : { opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[90] grid place-items-center bg-ink-950/70 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={reduce ? undefined : { opacity: 0, y: 24, scale: 0.98 }}
            animate={reduce ? undefined : { opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, y: 12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-lg rounded-xl border border-paper-3 bg-paper p-7 shadow-xl md:p-9"
          >
            <p className="text-xs font-medium uppercase tracking-[0.28em] text-brass-600">
              Notice
            </p>
            <h2
              id="disclaimer-title"
              className="mt-3 font-display text-2xl tracking-[-0.01em] text-slate-950"
            >
              Disclaimer &amp; Confirmation
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-700">
              The rules of the Bar Council of India prohibit advocates from
              advertising or soliciting work. By clicking{" "}
              <em>“I&nbsp;Agree”</em>, you acknowledge that you are seeking
              information about the Chambers of Alwin Srisundar of your own
              accord, that no solicitation or advertisement has been made, and
              that the contents of this site are for general information only
              and do not constitute legal advice.
            </p>
            <button
              type="button"
              onClick={() => setAgreed(true)}
              className="mt-7 h-11 w-full rounded-md bg-ink-950 px-6 text-sm font-medium text-paper transition-all duration-150 hover:bg-ink-800 active:scale-[0.99]"
            >
              I Agree — Enter Site
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
