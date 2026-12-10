import { ArrowRight, BusFront, Car, CarFront, Van } from "lucide-react";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { primaryDesk, site } from "@/lib/data";
import { waLink } from "@/lib/whatsapp";

const ICONS = [Car, CarFront, Van, BusFront];

/** The four vehicle classes, each with a driver from our team, beside the road they are best known on. */
export function Vehicles() {
  return (
    <section className="section" id="vehicles" aria-labelledby="vehicles-h">
      <div className="wrap grid items-stretch gap-12 lg:grid-cols-12 lg:gap-10">
        <Reveal className="relative order-2 lg:order-1 lg:col-span-6">
          <div className="photo h-full min-h-[380px] lg:min-h-[640px]">
            <Photo slug="thamarassery-churam" sizes="(min-width: 1024px) 1120px, 150vw" />
          </div>
          <div className="absolute bottom-5 left-5 right-5 flex items-center gap-4 rounded-2xl bg-paper/95 p-4 shadow-[0_18px_40px_-24px_rgb(6_42_33/0.6)] sm:right-auto sm:max-w-[360px]">
            <span className="display tnum grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-turmeric text-[1.6rem] text-ink">9</span>
            <span className="leading-snug">
              <span className="block font-semibold">Hairpins on the Thamarassery churam</span>
              <span className="text-[0.875rem] text-muted">The ghat road up to Wayanad, our home district</span>
            </span>
          </div>
        </Reveal>

        <div className="order-1 flex flex-col lg:order-2 lg:col-span-6 lg:pl-4">
          <Reveal>
            <h2 id="vehicles-h" className="display h2">
              Vehicles with <span className="accent-word">our own drivers</span>
            </h2>
            <p className="lead mt-5 max-w-[34rem]">A car for an airport run, a day out or the whole trip. Every vehicle comes with a driver from our team.</p>
          </Reveal>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {site.vehicles.map((v, i) => {
              const Icon = ICONS[i] ?? Car;
              return (
                <Reveal as="li" key={v.name} delay={i * 0.07} className="vehicle lift">
                  <span className="vehicle__road" aria-hidden="true">
                    <Icon className="vehicle__icon h-6 w-6" />
                  </span>
                  <span className="mt-5 block text-[1.0625rem] font-semibold leading-snug">{v.name}</span>
                  <span className="mt-1 block text-[0.9375rem] text-muted">{v.for}</span>
                  <span className="tnum mt-4 inline-flex rounded-full bg-green-100 px-3 py-1 text-[0.8125rem] font-semibold text-green">{v.seats}</span>
                </Reveal>
              );
            })}
          </ul>
          <Reveal className="mt-8 flex flex-wrap gap-3">
            <a href={waLink(primaryDesk.wa, "Hi CARLOZ, I would like to book a vehicle with a driver.")} className="btn" target="_blank" rel="noopener">
              <WhatsAppIcon className="h-5 w-5" /> Book a vehicle
            </a>
            <a href="#faq" className="btn btn--outline">
              Vehicle questions <ArrowRight className="btn__arrow h-[18px] w-[18px]" aria-hidden />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
