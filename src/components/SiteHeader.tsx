"use client";
import { useEffect, useRef, useState } from "react";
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

const MIST = "243 244 238";

/** The first solid background at or above an element, as "r g b"; the page's own ground when none is set. */
function groundOf(el: HTMLElement | null): string {
  for (let e = el; e; e = e.parentElement) {
    const n = getComputedStyle(e).backgroundColor.match(/[\d.]+/g)?.map(Number);
    if (n && (n.length < 4 || n[3] > 0.5)) return `${n[0]} ${n[1]} ${n[2]}`;
  }
  return MIST;
}

/** Dark enough that the bar's text should turn light (relative luminance under 0.35). */
function isDark(rgb: string): boolean {
  const [r, g, b] = rgb.split(" ").map((v) => {
    const c = Number(v) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 0.35;
}

const toHex = (rgb: string) => `#${rgb.split(" ").map((v) => Number(v).toString(16).padStart(2, "0")).join("")}`;

/** One bar that takes on the colour of whichever section is under it, clear over the top of the hero,
    tucked away while reading down and back on the way up. On phones the browser's own bar follows too. */
export function SiteHeader({ base = "", onDark = false }: { base?: string; onDark?: boolean }) {
  const { scrollY } = useScroll();
  const headerRef = useRef<HTMLElement>(null);
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [ground, setGround] = useState(onDark ? "11 42 32" : MIST);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(y > 24);
    if (y <= 480 || y < prev - 4) setHidden(false);
    else if (y > prev + 4 && !open) setHidden(true);
  });

  // read the section under the middle of the bar, once a frame at most
  useEffect(() => {
    let raf = 0;
    const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    const read = () => {
      raf = 0;
      const line = (headerRef.current?.offsetHeight ?? 72) / 2;
      const sections = document.querySelectorAll<HTMLElement>("main > section, footer");
      for (const s of sections) {
        const r = s.getBoundingClientRect();
        if (r.top <= line && r.bottom > line) {
          const g = s.dataset.ground ?? groundOf(s);
          setGround((prev) => (prev === g ? prev : g));
          if (meta && meta.content !== toHex(g)) meta.content = toHex(g);
          return;
        }
      }
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(read); };
    read();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);

  const dark = isDark(ground) && !open;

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
        ref={headerRef}
        className={["site-header fixed inset-x-0 top-0 z-50", solid && !open ? "is-solid" : "", dark ? "header-dark" : ""].join(" ")}
        style={{ ["--ground" as string]: open ? MIST : ground }}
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
