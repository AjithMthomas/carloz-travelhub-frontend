"use client";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Drama, Mountain, Sailboat, UtensilsCrossed, Waves } from "lucide-react";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";
import { districts, site } from "@/lib/data";

const ICONS = [Sailboat, Mountain, Waves, Drama, UtensilsCrossed];
const PHOTOS = ["kumbalangi-backwater", "pathanamthitta-gavi", "bekal-fort", "kathakali", "aranmula-valla-sadhya"];

/** Five sides of Kerala: pick one and its photograph comes up in the brush frame beside it. */
export function Experiences() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const chapters = site.chapters;

  return (
    <section className="section overflow-hidden" id="experiences" aria-labelledby="exp-h">
      <div className="wrap grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <Reveal>
            <h2 id="exp-h" className="display h2">
              Five things Kerala does <span className="accent-word">like nowhere else</span>
            </h2>
            <p className="lead mt-5 max-w-[32rem]">Most of our trips mix all five. Tell us which matter most and we build the route around them.</p>
          </Reveal>
          <ul className="mt-8 grid gap-2" role="list">
            {chapters.map((c, k) => {
              const Icon = ICONS[k] ?? Waves;
              const on = k === i;
              return (
                <li key={c.title}>
                  <button
                    type="button"
                    className="exp-item"
                    aria-pressed={on}
                    onClick={() => setI(k)}
                    onMouseEnter={() => setI(k)}
                    onFocus={() => setI(k)}
                  >
                    <span className="exp-item__icon"><Icon className="h-5 w-5" aria-hidden /></span>
                    <span className="flex flex-col text-left">
                      <span className="font-semibold">{c.title.replace(/^The /, "").replace(/^./, (s) => s.toUpperCase())}</span>
                      <span className="exp-item__line">{c.line}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="relative lg:col-span-7">
          <div className="exp-frame">
            <AnimatePresence initial={false}>
              <motion.div
                key={i}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: reduce ? 1 : 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                <Photo slug={PHOTOS[i] ?? chapters[i].photo} sizes="(min-width: 1024px) 56vw, 100vw" className="h-full w-full object-cover" />
              </motion.div>
            </AnimatePresence>
          </div>
          <span className="script pointer-events-none absolute -bottom-2 right-4 rotate-[-4deg] text-[2rem] text-green sm:text-[2.4rem]" aria-hidden="true">
            {chapters[i].title.replace(/^The /, "").toLowerCase()}
          </span>
        </div>
      </div>

      <div className="wrap mt-16">
        <Reveal className="rounded-[28px] bg-paper p-6 shadow-[0_0_0_1px_rgb(15_42_34/0.06)] sm:p-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="h3">Places most packages skip</h3>
            <p className="text-[0.9375rem] text-muted">One in every district. Open a district for the way there.</p>
          </div>
          <ul className="mt-5 flex flex-wrap gap-2">
            {districts.map((d) => (
              <li key={d.slug}>
                <a href={`/kerala/${d.slug}/#hidden`} className="hidden-chip group">
                  <span>{d.hidden.name}</span>
                  <span className="text-muted">{d.name}</span>
                  <ArrowUpRight className="h-4 w-4 text-green transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
