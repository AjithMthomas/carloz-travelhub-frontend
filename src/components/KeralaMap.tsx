"use client";
import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight, CalendarDays, Compass, Soup, Sparkles } from "lucide-react";
import { Photo } from "./Photo";
import { Edge } from "./Edge";
import { districts, keralaMap } from "@/lib/data";
import { planTrip } from "@/lib/plan";

const LIFT = 14;
const [, , VBW0, VBH0] = keralaMap.viewBox;
const VB = { x: -12, y: -24, w: VBW0 + 40, h: VBH0 + 56 };
const shapeBy = new Map(keralaMap.districts.map((s) => [s.name, s]));
const ALL_D = keralaMap.districts.map((s) => s.d).join(" ");

/** Kerala's 14 districts as a raised slab: a district lifts under the pointer, and a click or a tap raises it
    in turmeric and opens what to see there. The list beside it is the keyboard's way in. */
export function KeralaMap() {
  const reduce = useReducedMotion();
  const [current, setCurrent] = useState("wayanad");
  const [hover, setHover] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const order = useMemo(() => {
    const rest = districts.filter((d) => d.slug !== current && d.slug !== hover);
    const h = districts.filter((d) => d.slug === hover && d.slug !== current);
    const c = districts.filter((d) => d.slug === current);
    return [...rest, ...h, ...c];
  }, [current, hover]);

  const shown = hover ?? current;
  const sh = shapeBy.get(districts.find((d) => d.slug === shown)!.name)!;
  const tag = { left: ((sh.lx - VB.x) / VB.w) * 100, top: ((sh.ly - LIFT - VB.y) / VB.h) * 100 };
  const d = districts.find((x) => x.slug === current)!;

  const pick = (slug: string, fromMap: boolean) => {
    setCurrent(slug);
    setHover(null);
    if (fromMap && window.matchMedia("(max-width: 1023px)").matches) {
      panelRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }
  };

  return (
    <section className="section on-green km-section" id="districts" aria-labelledby="districts-h">
      <Edge position="top" color="var(--color-paper)" />
      <div className="wrap">
        <div className="km-grid">
          <div className="km-side">
            <h2 id="districts-h" className="display h2">
              Fourteen districts, <span className="accent-word">fourteen different trips</span>
            </h2>
            <p className="km-lead lead">Pick a district for what to see, the place most visitors miss, what to eat and when to go.</p>
            <ul className="km-list" aria-label="Kerala's districts, north to south">
              {districts.map((x) => (
                <li key={x.slug}>
                  <button
                    type="button"
                    className="km-btn"
                    aria-pressed={x.slug === current}
                    aria-controls="district-panel"
                    onClick={() => pick(x.slug, false)}
                    onMouseEnter={() => x.slug !== current && setHover(x.slug)}
                    onMouseLeave={() => setHover(null)}
                  >
                    {x.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="km">
            <div className="km-stage">
              <svg className="km-svg" viewBox={`${VB.x} ${VB.y} ${VB.w} ${VB.h}`} aria-hidden="true" focusable="false">
                <defs>
                  <filter id="km-blur" x="-30%" y="-10%" width="160%" height="120%">
                    <feGaussianBlur stdDeviation="9" />
                  </filter>
                  <path id="kp-all" d={ALL_D} />
                </defs>
                <g className="km-shadow" filter="url(#km-blur)" transform="translate(16 30)">
                  <use href="#kp-all" />
                </g>
                <g className="km-base">
                  {Array.from({ length: LIFT / 2 }, (_, i) => LIFT - i * 2).map((k) => (
                    <use key={k} href="#kp-all" transform={`translate(0 ${k})`} />
                  ))}
                </g>
                <g>
                  {order.map((x) => {
                    const s = shapeBy.get(x.name)!;
                    const on = x.slug === current;
                    const hv = x.slug === hover && !on;
                    return (
                      <g
                        key={x.slug}
                        className={`km-d${on ? " is-on" : ""}${hv ? " is-hover" : ""}`}
                        data-region={x.region}
                        onClick={() => pick(x.slug, true)}
                        onPointerEnter={(e) => e.pointerType === "mouse" && !on && setHover(x.slug)}
                        onPointerLeave={() => setHover(null)}
                      >
                        <g className="km-lift">
                          {[12, 10, 8, 6, 4, 2].map((k) => (
                            <path key={k} className="km-wall" d={s.d} transform={`translate(0 ${k})`} />
                          ))}
                          <path className="km-top" d={s.d} fillRule="evenodd" />
                        </g>
                      </g>
                    );
                  })}
                </g>
                <g>
                  {districts.map((x) => {
                    const s = shapeBy.get(x.name)!;
                    return <circle key={x.slug} className={`km-dot${x.slug === shown ? " is-on" : ""}`} cx={s.lx} cy={s.ly} r="4" />;
                  })}
                </g>
              </svg>
              <span className="km-tag" style={{ left: `${tag.left}%`, top: `${tag.top}%` }} aria-hidden="true">
                {districts.find((x) => x.slug === shown)!.name}
              </span>
            </div>
          </div>

          <div className="km-panel" id="district-panel" ref={panelRef} aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.article
                key={d.slug}
                initial={{ opacity: 0, y: reduce ? 0 : 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: reduce ? 0 : -10 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="dp"
                aria-labelledby="dp-h"
              >
                <div className="photo dp-media">
                  <Photo slug={d.photo} sizes="(min-width: 1024px) 34vw, 100vw" />
                  <span className="tag absolute left-3 top-3">{d.region === "Central" ? "Central Kerala" : d.region === "South" ? "South Kerala" : "Malabar"}</span>
                </div>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 id="dp-h" className="display text-[2.25rem] leading-none">
                    {d.name} <span lang="ml" className="ml ml-1 text-[0.7em] text-turmeric">{d.ml}</span>
                  </h3>
                  <a href={`/kerala/${d.slug}/`} className="link-arrow text-[0.9375rem]">
                    Full guide <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </a>
                </div>
                <p className="text-[1.0625rem] leading-relaxed">{d.line}</p>
                <div className="dp-cols">
                  <div>
                    <h4 className="dp-h4"><Sparkles className="h-4 w-4" aria-hidden /> Must see</h4>
                    <ul className="dp-list">
                      {d.mustSee.map((m) => <li key={m}>{m}</li>)}
                    </ul>
                  </div>
                  <div className="grid content-start gap-4">
                    <div>
                      <h4 className="dp-h4"><Compass className="h-4 w-4" aria-hidden /> The one most miss</h4>
                      <p><b className="font-semibold">{d.hidden.name}.</b> {d.hidden.line}</p>
                    </div>
                    <div>
                      <h4 className="dp-h4"><Soup className="h-4 w-4" aria-hidden /> Eat</h4>
                      <p>{d.eat.join(", ")}</p>
                    </div>
                  </div>
                </div>
                <div className="dp-foot">
                  <p className="flex items-start gap-2"><CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-turmeric" aria-hidden /> {d.months}</p>
                  <button type="button" className="btn btn--turmeric btn--sm" onClick={() => planTrip({ notes: `Interested in ${d.name}` })}>
                    Plan my trip <ArrowRight className="btn__arrow h-4 w-4" aria-hidden />
                  </button>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
      <Edge position="bottom" color="var(--color-mist)" variant={1} />
    </section>
  );
}
