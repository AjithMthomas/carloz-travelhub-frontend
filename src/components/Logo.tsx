/** The CARLOZ mark: a road that loops into a C (our drivers, the ghat roads) with a turmeric sun at its
    open end (the place you are headed). The wordmark sets the name with the descriptor under it. */
export function LogoMark({ className = "", onGreen = false }: { className?: string; onGreen?: boolean }) {
  const road = onGreen ? "#f3f4ee" : "#0d4d3e";
  const lane = onGreen ? "#0d4d3e" : "#f3f4ee";
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <path d="M48.85 17.86A22 22 0 1 0 48.85 46.14" fill="none" stroke={road} strokeWidth="13" style={{ transition: "stroke 420ms cubic-bezier(0.16, 1, 0.3, 1)" }} />
      <path d="M48.85 17.86A22 22 0 1 0 48.85 46.14" fill="none" stroke={lane} style={{ transition: "stroke 420ms cubic-bezier(0.16, 1, 0.3, 1)" }} strokeWidth="1.8" strokeDasharray="4.2 4.2" strokeLinecap="round" />
      <circle cx="53" cy="32" r="6.5" fill="#f2b630" />
    </svg>
  );
}

export function Logo({ onGreen = false, className = "" }: { onGreen?: boolean; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark className="h-9 w-9 shrink-0" onGreen={onGreen} />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[1.45rem] font-semibold tracking-[0.04em] transition-colors duration-[420ms] ${onGreen ? "text-[#fbfbf8]" : "text-ink"}`} style={{ fontStretch: "100%" }}>CARLOZ</span>
        <span className={`mt-1 whitespace-nowrap text-[0.6875rem] font-semibold uppercase tracking-[0.26em] transition-colors duration-[420ms] ${onGreen ? "text-on-green-muted" : "text-muted"}`}>Travel Hub</span>
      </span>
    </span>
  );
}
