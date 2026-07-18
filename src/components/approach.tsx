import { Reveal, StaggerGroup, StaggerItem } from "./reveal";

const STEPS = [
  {
    n: "01",
    title: "Listen first",
    body: "A confidential consultation to understand the facts, the documents and what is actually at stake — before any advice is given.",
  },
  {
    n: "02",
    title: "Assess honestly",
    body: "A clear-eyed written assessment of strengths, risks and realistic outcomes. No false comfort, no manufactured urgency.",
  },
  {
    n: "03",
    title: "Prepare exhaustively",
    body: "Pleadings, evidence and arguments built early and stress-tested — because most matters are decided by the side better prepared.",
  },
  {
    n: "04",
    title: "Advocate precisely",
    body: "Composed, well-researched advocacy in court, with the client informed at every hearing and every turn of the matter.",
  },
];

export function Approach() {
  return (
    <section id="approach" className="bg-ink-950 py-20 text-paper md:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[2fr_3fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal as="p" className="text-xs font-medium uppercase tracking-[0.28em] text-brass-400">
              The Approach
            </Reveal>
            <Reveal as="h2" delay={0.05} className="mt-4 font-display text-3xl tracking-[-0.02em] sm:text-4xl lg:text-5xl">
              How every matter
              <br />
              is handled.
            </Reveal>
            <Reveal as="p" delay={0.1} className="mt-5 max-w-md text-lg leading-relaxed text-paper/60">
              The method does not change with the size of the brief. Whether a
              bail application or a boardroom dispute, the sequence is the same.
            </Reveal>
          </div>

          <StaggerGroup className="space-y-4">
            {STEPS.map((s) => (
              <StaggerItem key={s.n}>
                <div className="group flex gap-6 rounded-xl border border-ink-700/70 bg-ink-900/60 p-6 transition-colors duration-200 hover:border-brass-500/40 md:p-8">
                  <span className="font-display text-3xl italic text-brass-500/70 transition-colors duration-200 group-hover:text-brass-400 sm:text-4xl">
                    {s.n}
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold text-paper">
                      {s.title}
                    </h3>
                    <p className="mt-2 max-w-[58ch] text-[15px] leading-relaxed text-paper/60">
                      {s.body}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
