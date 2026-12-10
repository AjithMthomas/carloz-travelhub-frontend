import { ArrowRight } from "lucide-react";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { primaryDesk, site } from "@/lib/data";
import { waLink } from "@/lib/whatsapp";

/** Partner stays: four kinds of place to sleep, and a desk card to ask about them. */
export function Stays() {
  return (
    <section className="section bg-paper" id="stays" aria-labelledby="stays-h">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:order-2 lg:col-span-4">
          <div className="flex flex-col gap-8 lg:sticky lg:top-[calc(var(--nav-h)+32px)]">
            <Reveal>
              <h2 id="stays-h" className="display h2">
                Partner stays <span className="accent-word">across Kerala</span>
              </h2>
              <p className="lead mt-5">We book rooms at properties we work with, chosen for your route and your budget, and confirm them before you travel.</p>
            </Reveal>
            <Reveal className="hidden rounded-[28px] bg-paddy p-7 lg:block">
              <StayAsk />
            </Reveal>
          </div>
        </div>

        <ul className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:order-1 lg:col-span-8">
          {site.stays.map((s, i) => (
            <Reveal as="li" key={s.name} delay={(i % 2) * 0.08}>
              <a href={waLink(primaryDesk.wa, `Hi CARLOZ, I would like to ask about ${s.name.toLowerCase()}.`)} target="_blank" rel="noopener" className="zoom-host group block">
                <span className="photo block aspect-[16/11]">
                  <Photo slug={s.photo} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" />
                  <span className="tag absolute bottom-3 left-3">{s.where}</span>
                </span>
                <span className="h3 mt-5 block">{s.name}</span>
                <span className="mt-2 block text-muted">{s.line}</span>
                <span className="link-arrow mt-3">Ask about {s.name.toLowerCase()} <ArrowRight className="h-4 w-4" aria-hidden /></span>
              </a>
            </Reveal>
          ))}
        </ul>

        <Reveal className="rounded-[28px] bg-paddy p-7 lg:hidden">
          <StayAsk />
        </Reveal>
      </div>
    </section>
  );
}

function StayAsk() {
  return (
    <>
      <p className="h3">Not sure where to stay?</p>
      <p className="mt-3 text-[0.9688rem] leading-relaxed text-ink">Send your route and budget. A desk suggests stays for each night, with photographs, on WhatsApp.</p>
      <a href={waLink(primaryDesk.wa, "Hi CARLOZ, could you suggest stays for my route?")} target="_blank" rel="noopener" className="btn mt-6 w-full">
        <WhatsAppIcon className="h-5 w-5" /> Ask for stays
      </a>
    </>
  );
}
