/** A plain wrapper. Sections no longer fade in on scroll: content is there when the page is. */
export function Reveal({ children, className = "", as = "div" }: { children: React.ReactNode; className?: string; delay?: number; as?: "div" | "li" }) {
  const Tag = as;
  return <Tag className={className}>{children}</Tag>;
}
