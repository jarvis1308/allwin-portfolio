import { Reveal } from "./reveal";
import { Landmark, Scale, ShieldCheck } from "lucide-react";

const CREDENTIALS = [
  {
    icon: Scale,
    title: "Enrolled with the Bar Council of Maharashtra & Goa",
    body: "Enrolment No. MAH/—/20—  (placeholder — update with actual number).",
  },
  {
    icon: Landmark,
    title: "Practising across Mumbai's trial & appellate forums",
    body: "From Magistrate Courts and the Sessions Court to the Bombay High Court and NCLT.",
  },
  {
    icon: ShieldCheck,
    title: "Confidential, conflict-checked engagements",
    body: "Every brief begins with a strict conflict check and complete confidentiality.",
  },
];

export function About() {
  return (
    <section id="about" className="bg-paper py-20 md:py-28 lg:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-4 sm:px-6 lg:grid-cols-[2fr_3fr] lg:gap-20 lg:px-8">
        {/* Portrait / monogram panel */}
        <Reveal className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-ink-950">
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-[0.12]"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 1px 1px, #7d818d 1px, transparent 0)",
                backgroundSize: "28px 28px",
              }}
            />
            <div className="absolute inset-0 grid place-items-center">
              <div className="text-center">
                <span className="font-display text-8xl italic text-brass-400">
                  AS
                </span>
                <p className="mt-3 text-[11px] uppercase tracking-[0.3em] text-paper/40">
                  Est. Mumbai
                </p>
              </div>
            </div>
            <div className="absolute inset-x-6 bottom-6 rounded-lg border border-paper/10 bg-ink-900/80 p-4 backdrop-blur-sm">
              <p className="text-sm text-paper/80">
                “A case is won twice — once in preparation, and once in court.”
              </p>
            </div>
          </div>
          <p className="mt-3 text-xs text-slate-500">
            Portrait placeholder — replace with a professional photograph.
          </p>
        </Reveal>

        {/* Bio */}
        <div>
          <Reveal as="p" className="text-xs font-medium uppercase tracking-[0.28em] text-brass-600">
            About the Advocate
          </Reveal>
          <Reveal as="h2" delay={0.05} className="mt-4 font-display text-3xl tracking-[-0.02em] text-slate-950 sm:text-4xl lg:text-5xl">
            Measured in court.
            <br />
            Relentless in preparation.
          </Reveal>

          <div className="mt-8 max-w-[65ch] space-y-5 text-[17px] leading-relaxed text-slate-700">
            <Reveal as="p" delay={0.1}>
              Alwin Srisundar is an advocate practising in Mumbai, Maharashtra,
              with a practice built on two pillars: defending individuals whose
              liberty and reputation are at stake, and advising businesses whose
              contracts and disputes shape their future.
            </Reveal>
            <Reveal as="p" delay={0.15}>
              His criminal defence work spans bail and anticipatory bail,
              trials, quashing petitions and appeals — including economic
              offences and white-collar matters. On the corporate side, he
              drafts and negotiates commercial contracts, advises on company and
              employment law questions, and represents clients in arbitration
              and commercial litigation.
            </Reveal>
            <Reveal as="p" delay={0.2}>
              Clients describe the same experience at every stage of a matter:
              clear advice on where they actually stand, honest assessment of
              risk, and courtroom advocacy that is thorough, composed and
              precise.
            </Reveal>
          </div>

          <ul className="mt-10 space-y-5">
            {CREDENTIALS.map((c, i) => (
              <Reveal as="li" key={c.title} delay={0.1 + i * 0.08} className="flex gap-4">
                <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-md bg-brass-500/10 text-brass-600">
                  <c.icon size={19} aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-[15px] font-semibold text-slate-950">
                    {c.title}
                  </span>
                  <span className="mt-0.5 block text-sm text-slate-700">
                    {c.body}
                  </span>
                </span>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
