"use client";
import { ArrowRight, ArrowUpRight, BedDouble, CarFront, Compass, Drama, Route } from "lucide-react";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";
import { STATS } from "./Hero";
import { site } from "@/lib/data";

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  journeys: Route,
  vehicles: CarFront,
  stays: BedDouble,
  culture: Drama,
  hidden: Compass,
};

const PHOTOS: Record<string, string> = {
  journeys: "alappuzha-snake-boat",
  vehicles: "ghat-road",
  stays: "houseboat-interior",
  culture: "kalaripayattu",
  hidden: "palakkad-silent-valley",
};

const HREFS: Record<string, string> = {
  journeys: "#packages",
  vehicles: "#vehicles",
  stays: "#stays",
  culture: "#experiences",
  hidden: "#experiences",
};

/** What CARLOZ arranges: five photo panels. On a wide screen the one under the pointer opens wide; on a phone they swipe. */
export function Ways() {
  return (
    <section className="section overflow-hidden" id="ways" aria-labelledby="ways-h">
      <div className="wrap">
        {/* the figures behind the hero, now that the hero stays clear */}
        <dl className="mb-14 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="flex flex-col-reverse rounded-2xl bg-paper px-4 py-3 shadow-[0_0_0_1px_rgb(15_42_34/0.06)]">
              <dt className="text-[0.8125rem] leading-snug text-muted">{s.label}</dt>
              <dd className="display tnum text-[1.75rem] leading-none text-green">{s.n}</dd>
            </div>
          ))}
        </dl>

        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
          <h2 id="ways-h" className="display h2 lg:col-span-7">
            One team for the <span className="accent-word">whole of Kerala</span>
          </h2>
          <div className="lg:col-span-5">
            <p className="lead max-w-[30rem]">
              Routes, vehicles, stays and the days in between, arranged by the same people on one WhatsApp chat.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#plan" className="btn">
                Plan my trip <ArrowRight className="btn__arrow h-[18px] w-[18px]" aria-hidden />
              </a>
              <a href="#why" className="btn btn--outline">Why CARLOZ</a>
            </div>
          </div>
        </Reveal>

        <ul className="ways-row rail mt-12">
          {site.ways.map((w, i) => {
            const Icon = ICONS[w.key] ?? Compass;
            return (
              <li key={w.key}>
                <Reveal delay={i * 0.06} className="h-full">
                  <a href={HREFS[w.key]} className="way-card zoom-host group">
                    <span className="photo absolute inset-0 !rounded-[inherit]">
                      <Photo slug={PHOTOS[w.key] ?? w.photo} eager sizes="(min-width: 1024px) 780px, 900px" />
                    </span>
                    <span className="way-card__shade" />
                    <span className="way-card__body">
                      <span className="way-card__icon"><Icon className="h-5 w-5" aria-hidden /></span>
                      <span className="h3">{w.name}</span>
                      <span className="way-card__line">{w.line}</span>
                    </span>
                    <span className="way-card__go" aria-hidden><ArrowUpRight className="h-5 w-5" /></span>
                  </a>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
