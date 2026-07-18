import { Reveal, StaggerGroup, StaggerItem } from "./reveal";
import {
  ArrowUpRight,
  Briefcase,
  FileSignature,
  Gavel,
  HandCoins,
  Scale,
  ShieldAlert,
} from "lucide-react";

const FLAGSHIP = [
  {
    icon: Gavel,
    kicker: "Flagship Practice",
    title: "Criminal Defence",
    body: "When liberty is on the line, strategy and speed decide outcomes. The chamber acts at every stage — from the first summons to the final appeal.",
    items: [
      "Bail & anticipatory bail",
      "Trial defence before Magistrate & Sessions Courts",
      "Quashing petitions & criminal writs",
      "Economic offences & white-collar defence",
      "Appeals & revisions before the Bombay High Court",
    ],
  },
  {
    icon: Briefcase,
    kicker: "Flagship Practice",
    title: "Corporate & Commercial",
    body: "Businesses need counsel who prevents disputes as skilfully as he fights them. The chamber advises founders, SMEs and companies through every commercial question.",
    items: [
      "Contract drafting, review & negotiation",
      "Shareholder & partnership disputes",
      "Arbitration & commercial litigation",
      "Employment & labour advisory",
      "Recovery proceedings & enforcement",
    ],
  },
];

const SUPPORTING = [
  {
    icon: ShieldAlert,
    title: "Cheque Bounce & NI Act",
    body: "Section 138 complaints and defence, from notice to trial.",
  },
  {
    icon: FileSignature,
    title: "Legal Documentation",
    body: "Notices, replies, MOUs, affidavits and settlement deeds drafted with precision.",
  },
  {
    icon: HandCoins,
    title: "Debt Recovery",
    body: "Structured recovery strategies through negotiation, suits and execution.",
  },
  {
    icon: Scale,
    title: "Legal Opinions",
    body: "Reasoned written opinions on exposure, strategy and settlement value.",
  },
];

export function PracticeAreas() {
  return (
    <section id="practice" className="bg-paper-2 py-20 md:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <Reveal as="p" className="text-xs font-medium uppercase tracking-[0.28em] text-brass-600">
            Practice Areas
          </Reveal>
          <Reveal as="h2" delay={0.05} className="mt-4 font-display text-3xl tracking-[-0.02em] text-slate-950 sm:text-4xl lg:text-5xl">
            Two pillars. One standard of preparation.
          </Reveal>
          <Reveal as="p" delay={0.1} className="mt-5 text-lg leading-relaxed text-slate-700">
            A deliberately focused practice — deep enough in each area to act
            decisively, broad enough to see the whole board.
          </Reveal>
        </div>

        <StaggerGroup className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {FLAGSHIP.map((p) => (
            <StaggerItem key={p.title}>
              <article className="group relative h-full overflow-hidden rounded-xl bg-ink-950 p-8 text-paper transition-all duration-200 hover:-translate-y-1 md:p-10">
                <div
                  aria-hidden="true"
                  className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-brass-500/10 blur-2xl transition-opacity duration-300 group-hover:opacity-100 opacity-60"
                />
                <div className="relative">
                  <div className="flex items-center justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-md border border-brass-500/40 text-brass-400">
                      <p.icon size={22} aria-hidden="true" />
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.24em] text-brass-400/80">
                      {p.kicker}
                    </span>
                  </div>
                  <h3 className="mt-7 font-display text-2xl tracking-[-0.01em] sm:text-3xl">
                    {p.title}
                  </h3>
                  <p className="mt-3 max-w-[52ch] text-[15px] leading-relaxed text-paper/60">
                    {p.body}
                  </p>
                  <ul className="mt-7 space-y-3 border-t border-paper/10 pt-6">
                    {p.items.map((it) => (
                      <li key={it} className="flex items-start gap-3 text-sm text-paper/80">
                        <span
                          aria-hidden="true"
                          className="mt-[7px] h-1.5 w-1.5 shrink-0 rotate-45 bg-brass-400"
                        />
                        {it}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#contact"
                    className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-brass-300 transition-colors hover:text-brass-400"
                  >
                    Discuss your matter
                    <ArrowUpRight
                      size={15}
                      aria-hidden="true"
                      className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <StaggerGroup className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SUPPORTING.map((s) => (
            <StaggerItem key={s.title} className="h-full">
              <article className="h-full rounded-xl border border-paper-3 bg-paper p-6 transition-all duration-200 hover:-translate-y-1 hover:border-brass-500/50 hover:shadow-md">
                <span className="grid h-10 w-10 place-items-center rounded-md bg-brass-500/10 text-brass-600">
                  <s.icon size={19} aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-slate-950">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">
                  {s.body}
                </p>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
