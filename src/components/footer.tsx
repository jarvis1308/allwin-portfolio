const LINKS = [
  { href: "#about", label: "About" },
  { href: "#practice", label: "Practice Areas" },
  { href: "#approach", label: "Approach" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="bg-ink-950 text-paper">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[2fr_1fr_2fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center border border-brass-500/70 font-display text-sm text-brass-400">
                AS
              </span>
              <div className="leading-tight">
                <p className="font-display text-[15px] tracking-wide">
                  Alwin Srisundar
                </p>
                <p className="text-[10px] uppercase tracking-[0.22em] text-paper/50">
                  Advocate · Mumbai
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-paper/50">
              Criminal defence and corporate &amp; commercial counsel, appearing
              before courts and tribunals across Mumbai and Maharashtra.
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-paper/40">
              Navigate
            </p>
            <ul className="mt-4 space-y-2.5">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-paper/65 transition-colors hover:text-paper"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-paper/40">
              Disclaimer
            </p>
            <p className="mt-4 text-xs leading-relaxed text-paper/45">
              As per the rules of the Bar Council of India, advocates are not
              permitted to solicit work or advertise. This website provides
              general information about the Chambers of Alwin Srisundar for
              those who seek it of their own accord; it is not an advertisement
              or solicitation. Nothing on this site constitutes legal advice,
              and viewing it does not create an advocate–client relationship.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-ink-700/70 pt-6 text-xs text-paper/40 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} Chambers of Alwin Srisundar. All
            rights reserved.
          </p>
          <p>Enrolled with the Bar Council of Maharashtra &amp; Goa.</p>
        </div>
      </div>
    </footer>
  );
}
