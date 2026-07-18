"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { CountUp } from "./count-up";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function ScalesOrnament() {
  return (
    <svg
      viewBox="0 0 320 380"
      fill="none"
      aria-hidden="true"
      className="h-full w-full"
    >
      <g stroke="currentColor" strokeWidth="1.5">
        {/* column */}
        <line x1="160" y1="40" x2="160" y2="300" />
        <path d="M120 316 h80" />
        <path d="M104 330 h112" />
        {/* finial */}
        <circle cx="160" cy="30" r="8" />
        {/* beam */}
        <line x1="56" y1="86" x2="264" y2="86" />
        <circle cx="160" cy="86" r="5" fill="currentColor" stroke="none" />
        {/* left pan */}
        <line x1="56" y1="86" x2="30" y2="176" />
        <line x1="56" y1="86" x2="82" y2="176" />
        <path d="M18 176 h76 a38 38 0 0 1 -76 0 Z" />
        {/* right pan */}
        <line x1="264" y1="86" x2="238" y2="176" />
        <line x1="264" y1="86" x2="290" y2="176" />
        <path d="M226 176 h76 a38 38 0 0 1 -76 0 Z" />
      </g>
    </svg>
  );
}

export function Hero() {
  const reduce = useReducedMotion();

  const fade = (delay: number) => ({
    initial: reduce ? undefined : { opacity: 0, y: 26 },
    animate: reduce ? undefined : { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: EASE },
  });

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-ink-950 text-paper"
    >
      {/* dot grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #7d818d 1px, transparent 0)",
          backgroundSize: "34px 34px",
        }}
      />
      {/* brass glow */}
      <div
        aria-hidden="true"
        className="absolute -top-40 right-[-10%] h-[560px] w-[560px] rounded-full bg-brass-500/[0.09] blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 pt-36 pb-20 sm:px-6 md:pt-44 md:pb-28 lg:grid-cols-[7fr_5fr] lg:gap-8 lg:px-8">
        <div>
          <motion.p
            {...fade(0)}
            className="text-xs font-medium uppercase tracking-[0.28em] text-brass-400"
          >
            Advocate · Criminal Defence &amp; Corporate Counsel · Mumbai
          </motion.p>

          <motion.h1
            {...fade(0.1)}
            className="mt-6 font-display text-5xl leading-[1.08] tracking-[-0.02em] sm:text-6xl lg:text-7xl"
          >
            Counsel for the
            <br />
            moments that
            <br />
            <span className="italic text-brass-300">decide everything.</span>
          </motion.h1>

          <motion.p
            {...fade(0.2)}
            className="mt-7 max-w-xl text-lg leading-relaxed text-paper/65"
          >
            The Chambers of Alwin Srisundar represents individuals and
            businesses in criminal trials, bail and appeals, and advises
            companies on contracts, disputes and compliance — before courts and
            tribunals across Mumbai and Maharashtra.
          </motion.p>

          <motion.div {...fade(0.3)} className="mt-10 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="inline-flex h-11 items-center gap-2 rounded-md bg-brass-500 px-6 text-sm font-medium text-ink-950 transition-all duration-150 hover:bg-brass-400 hover:scale-[1.02] active:scale-[0.98]"
            >
              Book a Consultation
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a
              href="#practice"
              className="inline-flex h-11 items-center gap-2 rounded-md border border-paper/25 px-6 text-sm font-medium text-paper transition-colors duration-150 hover:bg-paper/10"
            >
              Explore Practice Areas
            </a>
          </motion.div>

          <motion.dl
            {...fade(0.42)}
            className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-paper/15 pt-8"
          >
            {[
              { value: 12, suffix: "+", label: "Years at the Bar" },
              { value: 400, suffix: "+", label: "Matters handled" },
              { value: 6, suffix: "", label: "Courts & tribunals" },
            ].map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-3xl text-paper sm:text-4xl">
                  <CountUp to={s.value} suffix={s.suffix} />
                </dd>
                <dd className="mt-1 text-xs uppercase tracking-[0.14em] text-paper/45">
                  {s.label}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          initial={reduce ? undefined : { opacity: 0, scale: 0.96 }}
          animate={reduce ? undefined : { opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.35, ease: EASE }}
          aria-hidden="true"
          className="relative mx-auto hidden h-[420px] w-[340px] text-brass-500/70 lg:block"
        >
          <motion.div
            animate={reduce ? undefined : { y: [0, -10, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="h-full w-full"
          >
            <ScalesOrnament />
          </motion.div>
          <div className="pointer-events-none absolute inset-x-8 bottom-0 h-px bg-gradient-to-r from-transparent via-brass-500/50 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}
