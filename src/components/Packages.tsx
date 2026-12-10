"use client";
import { useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import { ArrowRight, CalendarDays, Clock, MapPin } from "lucide-react";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";
import { journeys } from "@/lib/data";
import { planTrip } from "@/lib/plan";

type J = (typeof journeys)[number] & { tags?: string[] };
const ALL = "All routes";
const FILTERS = [ALL, "Backwaters", "Hills", "Culture", "Coast", "Food", "Adventure", "Ayurveda"];
const BAND = "kolukkumalai-ridges";

/** Eight routes to start from, as cards that sort by what you want to see, over a band of hills. */
export function Packages() {
  const reduce = useReducedMotion();
  const [f, setF] = useState(ALL);
  const list = useMemo(() => (journeys as J[]).filter((j) => f === ALL || j.tags?.includes(f)), [f]);

  return (
    <section className="section pkg-section lg:min-h-[200svh]" id="packages" aria-labelledby="packages-h">
      <div className="pkg-band" aria-hidden="true">
        <Photo slug={BAND} sizes="(max-width: 767px) 230vw, 100vw" alt="" />
      </div>
      <div className="wrap relative">
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[40rem]">
            <h2 id="packages-h" className="display h2">
              Tour packages, from a weekend <span className="accent-word">to twelve days</span>
            </h2>
            <p className="lead mt-5">Each route is a starting point. We change the days, the stays and the pace to fit you, then quote on WhatsApp.</p>
          </div>
        </Reveal>

        <LayoutGroup>
          <div className="pkg-filters" role="group" aria-label="Show routes for">
            {FILTERS.map((x) => (
              <button key={x} type="button" className="pkg-pill" aria-pressed={f === x} onClick={() => setF(x)}>
                {f === x && <motion.span layoutId="pkg-pill" className="pkg-pill__bg" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
                <span className="relative">{x}</span>
              </button>
            ))}
          </div>

          <motion.ul layout={!reduce} className="pkg-grid">
            <AnimatePresence mode="popLayout" initial={false}>
              {list.map((j) => (
                <motion.li
                  key={j.slug}
                  layout={!reduce}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="pkg-card lift zoom-host"
                >
                  <div className="photo aspect-[4/3]">
                    <Photo slug={j.photo} eager sizes="(min-width: 1280px) 300px, (min-width: 768px) 45vw, 90vw" />
                    <span className="tag absolute left-3 top-3"><Clock className="h-3.5 w-3.5" aria-hidden /> {j.days} days</span>
                  </div>
                  <div className="flex flex-1 flex-col gap-3 px-2 pb-2 pt-4">
                    <h3 className="h3">{j.name}</h3>
                    <p className="flex items-start gap-2 text-[0.9375rem] text-muted"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-green" aria-hidden />{j.route}</p>
                    <p className="text-[0.9375rem] leading-relaxed">{j.line}</p>
                    <p className="mt-auto flex items-center gap-2 border-t border-line pt-3 text-[0.875rem] text-muted">
                      <CalendarDays className="h-4 w-4 shrink-0 text-green" aria-hidden /> Best: {j.season}
                    </p>
                    <button type="button" className="btn btn--sm w-full" onClick={() => planTrip({ notes: `Interested in the ${j.name} route (${j.days} days)` })}>
                      Get a quote <ArrowRight className="btn__arrow h-4 w-4" aria-hidden />
                    </button>
                  </div>
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        </LayoutGroup>
      </div>
    </section>
  );
}
