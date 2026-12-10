import { ArrowRight } from "lucide-react";
import { Logo } from "./Logo";
import { Edge } from "./Edge";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { desks, districts, primaryDesk } from "@/lib/data";
import { waLink } from "@/lib/whatsapp";

const COLS = (b: string) => [
  {
    title: "Trips",
    links: [
      { label: "Tour packages", href: `${b}#packages` },
      { label: "The 14 districts", href: `${b}#districts` },
      { label: "Five sides of Kerala", href: `${b}#experiences` },
      { label: "Kerala food", href: "/food/" },
      { label: "Kerala by month", href: `${b}#seasons` },
    ],
  },
  {
    title: "Book",
    links: [
      { label: "Vehicles with drivers", href: `${b}#vehicles` },
      { label: "Partner stays", href: `${b}#stays` },
      { label: "Plan my trip", href: `${b}#plan` },
      { label: "Questions", href: `${b}#faq` },
    ],
  },
];

/** Turmeric call band riding over the green footer, then the links and the legal line. */
export function SiteFooter({ base = "", above = "var(--color-mist)" }: { base?: string; above?: string }) {
  const hello = waLink(primaryDesk.wa, "Hi CARLOZ, I would like to plan a Kerala trip.");
  return (
    <footer className="footer" aria-labelledby="footer-h">
      <div className="footer-lead" style={{ ["--above" as string]: above }}>
        <div className="footer-lead__edge"><Edge position="top" color={above} variant={1} /></div>
        <div className="wrap">
        <div className="cta-band">
          <svg className="cta-band__wave" viewBox="0 0 360 200" fill="none" aria-hidden="true">
            <path d="M0 150c40-30 80-30 120 0s80 30 120 0 80-30 120 0M0 110c40-30 80-30 120 0s80 30 120 0 80-30 120 0M0 70c40-30 80-30 120 0s80 30 120 0 80-30 120 0" stroke="currentColor" strokeWidth="10" strokeLinecap="round" />
          </svg>
          <div className="relative">
            <h2 id="footer-h" className="display text-[clamp(2rem,1.3rem+2.4vw,3.25rem)] leading-[1]">Your Kerala trip starts on WhatsApp</h2>
            <p className="mt-3 max-w-[52ch] text-ink/80">Tell a desk your dates and what you want to see. You get the route, the stays, the vehicle and a written quote on the same chat.</p>
          </div>
          <div className="relative flex flex-col gap-3 sm:flex-row">
            <a className="btn" href={`${base}#plan`}>Plan my trip <ArrowRight className="btn__arrow h-[18px] w-[18px]" aria-hidden /></a>
            <a className="btn btn--light" href={hello} target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="h-5 w-5" /> Message a desk</a>
          </div>
        </div>
        </div>
      </div>
      <div className="wrap">

        <div className="grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-4">
            <a href={`${base}#top`} aria-label="CARLOZ Travel Hub, back to the top" className="inline-flex"><Logo onGreen /></a>
            <p className="mt-5 max-w-[34ch] text-on-green-muted">Tours, vehicles with our own drivers and partner stays across all 14 districts of Kerala. Based in Wayanad.</p>
          </div>
          {COLS(base).map((c) => (
            <nav key={c.title} aria-label={c.title} className="lg:col-span-2">
              <p className="font-semibold">{c.title}</p>
              <ul className="mt-3 grid">
                {c.links.map((l) => (
                  <li key={l.href}><a className="footer-link" href={l.href}>{l.label}</a></li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="lg:col-span-4">
            <p className="font-semibold">WhatsApp desks</p>
            <ul className="mt-3 grid gap-3">
              {desks.map((d) => (
                <li key={d.wa}>
                  <a className="footer-desk" href={waLink(d.wa, "Hi CARLOZ, I would like to plan a Kerala trip.")} target="_blank" rel="noopener noreferrer">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#25d366] text-white"><WhatsAppIcon className="h-5 w-5" /></span>
                    <span><span className="block text-[0.8125rem] text-on-green-muted">{d.role}</span><span className="tnum font-semibold">{d.display}</span></span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-on-green/15 py-6">
          <nav aria-label="Kerala districts">
            <p className="text-[0.875rem] font-semibold">District guides</p>
            <ul className="mt-1 flex flex-wrap gap-x-5 text-[0.875rem]">
              {districts.map((d) => (
                <li key={d.slug}><a className="footer-link" href={`/kerala/${d.slug}/`}>{d.name}</a></li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex flex-col gap-3 border-t border-on-green/15 py-6 text-[0.875rem] text-on-green-muted md:flex-row md:items-center md:justify-between">
          <p>© 2026 CARLOZ | TRAVEL HUB, Wayanad, Kerala</p>
          <p className="flex flex-wrap gap-x-5 gap-y-1">
            <a className="footer-link" href="/privacy/">Privacy</a>
            <a className="footer-link" href="/terms/">Terms</a>
            <a className="footer-link" href="/credits/">Photographs via Wikimedia Commons. Map: DataMeet.</a>
          </p>
        </div>
      </div>
      <div className="h-24 lg:hidden" aria-hidden="true" />
    </footer>
  );
}
