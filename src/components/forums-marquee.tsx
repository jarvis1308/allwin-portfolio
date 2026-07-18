const FORUMS = [
  "Bombay High Court",
  "City Civil & Sessions Court, Mumbai",
  "Metropolitan Magistrate Courts",
  "NCLT, Mumbai Bench",
  "MahaRERA",
  "Arbitral Tribunals",
  "Consumer Commissions",
];

export function ForumsMarquee() {
  return (
    <section
      aria-label="Forums of practice"
      className="border-y border-ink-800 bg-ink-900 py-5"
    >
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink-900 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink-900 to-transparent" />
        <div className="flex w-max animate-marquee gap-0 motion-reduce:animate-none">
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy === 1}
              className="flex shrink-0 items-center"
            >
              {FORUMS.map((f) => (
                <li
                  key={f}
                  className="flex items-center gap-8 pr-8 text-sm uppercase tracking-[0.18em] text-paper/40"
                >
                  <span className="whitespace-nowrap">{f}</span>
                  <span className="text-brass-500/60" aria-hidden="true">
                    ✦
                  </span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
