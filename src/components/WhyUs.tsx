import { ArrowRight, BadgeCheck, MapPinned, MessagesSquare, SteeringWheel } from "lucide-react";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";
import { LogoMark } from "./Logo";

const POINTS = [
  { icon: SteeringWheel, title: "Our own drivers", line: "Not a driver from a list: ours know the ghat roads and the stops worth making along them." },
  { icon: MessagesSquare, title: "One WhatsApp chat, start to finish", line: "The desk that plans your days is the desk you message from the road." },
  { icon: MapPinned, title: "All 14 districts, not the usual five", line: "Kasaragod's lake temple and Kollam's island canals, as well as Munnar and Alappuzha." },
  { icon: BadgeCheck, title: "Stays we know", line: "Houseboats, heritage homes and estates from properties we work with, matched to your route." },
];

/** Why plan with CARLOZ: a collage of the trip on one side, four plain reasons on the other. */
export function WhyUs() {
  return (
    <section className="section bg-paper" id="why" aria-labelledby="why-h">
      <div className="wrap grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <Reveal className="relative lg:col-span-6">
          <div className="collage">
            <div className="photo collage__a"><Photo slug="coir-making" focus="68% 45%" sizes="(min-width: 1024px) 600px, 90vw" /></div>
            <div className="photo collage__b"><Photo slug="appam-curry" sizes="(min-width: 1024px) 18vw, 40vw" /></div>
            <div className="photo collage__c"><Photo slug="thrissur-pooram" sizes="(min-width: 1024px) 20vw, 45vw" /></div>
            <div className="collage__badge">
              <LogoMark className="h-10 w-10" />
              <span className="flex flex-col leading-tight">
                <span className="display text-[1.6rem] leading-none text-green">14</span>
                <span className="text-[0.8125rem] font-medium text-muted">districts, one team</span>
              </span>
            </div>
            <svg className="collage__path" viewBox="0 0 220 120" aria-hidden="true" focusable="false">
              <path d="M6 110 C 60 20, 140 100, 196 22" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="6 7" strokeLinecap="round" />
              <path d="M188 14 l14 4 -6 13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </Reveal>

        <div className="lg:col-span-6 lg:pl-6">
          <Reveal>
            <h2 id="why-h" className="display h2">
              Why travellers plan Kerala <span className="accent-word">with us</span>
            </h2>
            <p className="lead mt-5 max-w-[34rem]">We are a Wayanad team. We drive the roads ourselves, and we book stays at properties we work with.</p>
          </Reveal>
          <ul className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {POINTS.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 0.08} className="group flex flex-col gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-green-100 text-green transition-all duration-500 ease-[var(--ease-spring)] group-hover:-rotate-6 group-hover:bg-green group-hover:text-on-green">
                  <p.icon className="h-[22px] w-[22px]" aria-hidden />
                </span>
                <h3 className="text-[1.125rem] font-semibold leading-snug">{p.title}</h3>
                <p className="text-[0.9688rem] leading-relaxed text-muted">{p.line}</p>
              </Reveal>
            ))}
          </ul>
          <Reveal className="mt-10">
            <a href="#plan" className="btn">
              Plan my trip <ArrowRight className="btn__arrow h-[18px] w-[18px]" aria-hidden />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
