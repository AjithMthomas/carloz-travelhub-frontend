"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { primaryDesk } from "@/lib/data";
import { waLink } from "@/lib/whatsapp";

/** The phone's bottom bar: shown once the hero has scrolled away, hidden while the form or footer is on screen. */
export function ActionBar({ base = "" }: { base?: string }) {
  const [show, setShow] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const hero = document.getElementById("top");
    const blockers = [document.getElementById("plan"), document.querySelector("footer")].filter(Boolean) as Element[];
    let pastHero = !hero;
    const covered = new Set<Element>();
    const update = () => setShow(pastHero && covered.size === 0);

    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === hero) pastHero = !e.isIntersecting;
        else if (e.isIntersecting) covered.add(e.target);
        else covered.delete(e.target);
      }
      update();
    }, { rootMargin: "0px 0px -20% 0px" });
    if (hero) io.observe(hero);
    blockers.forEach((b) => io.observe(b));
    update();
    return () => io.disconnect();
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="actionbar"
          initial={reduce ? { opacity: 0 } : { y: 96, opacity: 0 }}
          animate={reduce ? { opacity: 1 } : { y: 0, opacity: 1 }}
          exit={reduce ? { opacity: 0 } : { y: 96, opacity: 0 }}
          transition={{ type: "spring", stiffness: 380, damping: 34 }}
        >
          <a className="btn btn--sm flex-1" href={`${base}#plan`}>
            Plan my trip <ArrowRight className="btn__arrow h-4 w-4" aria-hidden />
          </a>
          <a
            className="btn btn--sm btn--light !px-4"
            href={waLink(primaryDesk.wa, "Hi CARLOZ, I would like to plan a Kerala trip.")}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Message ${primaryDesk.role} on WhatsApp`}
          >
            <WhatsAppIcon className="h-5 w-5 text-[#1a9e4b]" /> WhatsApp
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
