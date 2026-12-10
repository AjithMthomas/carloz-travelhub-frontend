"use client";
import { ArrowRight, CalendarHeart, MessageCircleMore, Route, Send } from "lucide-react";
import { Reveal } from "./Reveal";
import { useMonth } from "@/lib/useMonth";
import { site } from "@/lib/data";

const ICONS = [Send, Route, CalendarHeart];

/** How a trip comes together, then this month's reason to come, on a turmeric band. */
export function Steps() {
  const m = useMonth();
  const season = site.seasons[m];

  return (
    <section className="section bg-paper lg:min-h-[100svh]" id="how" aria-labelledby="how-h">
      <div className="wrap">
        <Reveal className="mx-auto max-w-[44rem] text-center">
          <h2 id="how-h" className="display h2">
            From first message to <span className="accent-word">first morning</span>
          </h2>
          <p className="lead mx-auto mt-5 max-w-[36rem]">No forms to fill in for days. Tell us what you want to see; we send back a plan you can change.</p>
        </Reveal>

        <ol className="steps mt-14">
          {site.steps.map((s, i) => {
            const Icon = ICONS[i] ?? MessageCircleMore;
            return (
              <Reveal as="li" key={s.title} delay={i * 0.1} className="step lift">
                <span className="flex items-center justify-between">
                  <span className="display tnum grid h-12 w-12 place-items-center rounded-2xl bg-green text-[1.5rem] text-on-green">{i + 1}</span>
                  <span className="grid h-14 w-14 place-items-center rounded-full border-2 border-dashed border-turmeric/80 text-green">
                    <Icon className="h-6 w-6" aria-hidden />
                  </span>
                </span>
                <h3 className="h3 mt-8">{s.title}</h3>
                <p className="mt-2 text-muted">{s.line}</p>
              </Reveal>
            );
          })}
        </ol>

        <Reveal className="season-band mt-10" delay={0.1}>
          <div className="flex items-center gap-5">
            <span className="display tnum shrink-0 text-[3.5rem] leading-none sm:text-[4.5rem]">{season.month.slice(0, 3)}</span>
            <span className="flex flex-col">
              <span className="script text-[1.6rem] leading-none">in season this month</span>
              <span className="mt-2 max-w-[38rem] font-medium leading-snug">{season.line}</span>
            </span>
          </div>
          <a href="#seasons" className="btn btn--light shrink-0">
            See the year <ArrowRight className="btn__arrow h-[18px] w-[18px]" aria-hidden />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
