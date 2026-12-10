"use client";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, CloudRain, Sun, SunMedium } from "lucide-react";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";
import { useMonth } from "@/lib/useMonth";
import { site } from "@/lib/data";
import { planTrip } from "@/lib/plan";

/** Which kind of weather a month brings, as Kerala Tourism describes its seasons. */
function weather(m: number) {
  if (m >= 5 && m <= 8) return { label: "Monsoon", note: "Green, quiet, the season for Ayurveda", Icon: CloudRain };
  if (m === 3 || m === 4) return { label: "Summer", note: "Warm on the coast, cool in the hills", Icon: SunMedium };
  return { label: "Dry and cool", note: "Clear days, the busiest months", Icon: Sun };
}

const PHOTO_FOR: Record<string, string> = { Monsoon: "nehru-trophy", Summer: "munnar-tea", "Dry and cool": "palms-sunset" };

/** Kerala month by month: pick a month, read why to come then. Opens on the visitor's own month. */
export function Seasons() {
  const reduce = useReducedMotion();
  const now = useMonth();
  const [picked, setM] = useState<number | null>(null);
  const m = picked ?? now;
  const s = site.seasons[m];
  const w = weather(m);

  return (
    <section className="section" id="seasons" aria-labelledby="seasons-h">
      <div className="wrap">
        <Reveal className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <h2 id="seasons-h" className="display h2 max-w-[18ch]">
            Kerala <span className="accent-word">month by month</span>
          </h2>
          <p className="lead max-w-[34rem]">Every month has a reason to come. Pick yours to see what is on.</p>
        </Reveal>

        <div className="months mt-8" role="group" aria-label="Months">
          {site.seasons.map((x, i) => (
            <button key={x.month} type="button" className="month" aria-pressed={i === m} onClick={() => setM(i)}>
              {i === now && <span className="month__now">This month</span>}
              <span className="font-semibold">{x.month.slice(0, 3)}</span>
              <span className={`text-[0.75rem] ${i === m ? "text-on-green-muted" : "text-muted"}`}>{weather(i).label}</span>
            </button>
          ))}
        </div>

        <div className="mt-6 grid overflow-hidden rounded-[32px] bg-paper shadow-[0_0_0_1px_rgb(15_42_34/0.06)] lg:grid-cols-12">
          <div className="relative min-h-[260px] lg:col-span-5 lg:min-h-[400px]">
            <AnimatePresence initial={false}>
              <motion.div key={w.label} className="photo absolute inset-0 !rounded-none" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
                <Photo slug={PHOTO_FOR[w.label]} sizes="(min-width: 1024px) 40vw, 100vw" />
              </motion.div>
            </AnimatePresence>
            <span className="tag absolute left-4 top-4 z-10"><w.Icon className="h-4 w-4 text-green" aria-hidden /> {w.label}</span>
          </div>
          <div className="flex flex-col justify-center gap-5 p-7 sm:p-10 lg:col-span-7 lg:px-14 lg:py-12">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={m} initial={{ opacity: 0, y: reduce ? 0 : 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reduce ? 0 : -8 }} transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}>
                <p className="display text-[clamp(3rem,2rem+4vw,5.5rem)] leading-[0.9] text-green">{s.month}</p>
                <p className="mt-5 max-w-[36rem] text-[1.1875rem] leading-relaxed">{s.line}</p>
                <p className="mt-3 text-[0.9375rem] text-muted">{w.note}.</p>
              </motion.div>
            </AnimatePresence>
            <div>
              <button type="button" className="btn" onClick={() => planTrip({ dates: s.month })}>
                Plan a {s.month} trip <ArrowRight className="btn__arrow h-[18px] w-[18px]" aria-hidden />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
