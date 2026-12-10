"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowRight, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { desks } from "@/lib/data";
import { waLink } from "@/lib/whatsapp";
import { SCROLL_LOCK_EVENT } from "@/lib/plan";

const LINKS = [
  { href: "#packages", label: "Packages" },
  { href: "#districts", label: "Districts" },
  { href: "/food/", label: "Food" },
  { href: "#vehicles", label: "Vehicles" },
  { href: "#stays", label: "Stays" },
  { href: "#seasons", label: "Seasons" },
];

/** One bar: clear over the hero, mist once the page moves, tucked away while reading down and back on the way up. */
export function SiteHeader({ base = "", onDark = false }: { base?: string; onDark?: boolean }) {
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(y > 24);
    if (y <= 480 || y < prev - 4) setHidden(false);
    else if (y > prev + 4 && !open) setHidden(true);
  });

  const dark = onDark && !solid && !open;

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    window.dispatchEvent(new CustomEvent(SCROLL_LOCK_EVENT, { detail: open }));
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      window.dispatchEvent(new CustomEvent(SCROLL_LOCK_EVENT, { detail: false }));
    };
  }, [open]);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-mist">
        Skip to content
      </a>
      <motion.header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
          solid ? "bg-mist/88 shadow-[0_1px_0_rgb(15_42_34/0.08),0_12px_32px_-24px_rgb(6_42_33/0.35)] backdrop-blur-md" : "bg-transparent"
        } ${dark ? "header-dark" : ""}`}
        animate={{ y: hidden ? "-100%" : "0%" }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="wrap flex h-[var(--nav-h)] items-center justify-between gap-6">
          <a href={`${base}#top`} className="rounded-lg" aria-label="CARLOZ Travel Hub, home">
            <Logo onGreen={dark} />
          </a>
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href.startsWith("/") ? l.href : `${base}${l.href}`} className="nav-link">{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <a href={`${base}#plan`} className="btn btn--sm hidden sm:inline-flex">
              Plan my trip <ArrowRight className="btn__arrow h-4 w-4" aria-hidden />
            </a>
            <button
              type="button"
              className="icon-btn lg:hidden"
              aria-expanded={open}
              aria-controls="menu-sheet"
              aria-label={open ? "Close the menu" : "Open the menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-sheet"
            className="fixed inset-0 z-40 flex flex-col bg-mist pt-[var(--nav-h)] lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <nav aria-label="Menu" className="wrap flex flex-1 flex-col justify-between pb-8 pt-6">
              <ul className="flex flex-col">
                {[...LINKS, { href: "#plan", label: "Plan my trip" }].map((l, i) => (
                  <motion.li key={l.href} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 + i * 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}>
                    <a href={l.href.startsWith("/") ? l.href : `${base}${l.href}`} onClick={() => setOpen(false)} className="display flex min-h-[64px] items-center justify-between border-b border-line text-[2.25rem]">
                      {l.label}
                      <ArrowRight className="h-6 w-6 text-green" aria-hidden />
                    </a>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-8 grid gap-3">
                {desks.map((d) => (
                  <a key={d.wa} href={waLink(d.wa, "Hi CARLOZ, I would like to plan a Kerala trip.")} className="flex min-h-[60px] items-center gap-3 rounded-2xl border border-line bg-paper px-4">
                    <WhatsAppIcon className="h-6 w-6 text-[#1da851]" />
                    <span className="flex flex-col leading-tight">
                      <span className="text-sm text-muted">{d.role}</span>
                      <span className="tnum font-semibold">{d.display}</span>
                    </span>
                  </a>
                ))}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
