"use client";
import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { Reveal } from "./Reveal";
import { Edge } from "./Edge";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { desks, site } from "@/lib/data";
import { waLink } from "@/lib/whatsapp";

/** The questions people ask before they book, beside the two WhatsApp desks that answer the rest. */
export function Questions() {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();

  return (
    <section className="section bg-paper lg:min-h-[100svh]" id="faq" aria-labelledby="faq-h">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <Reveal>
            <h2 id="faq-h" className="display h2">
              Questions <span className="accent-word">before you book</span>
            </h2>
          </Reveal>
          <div className="mt-8 border-t border-line">
            {site.faq.map((f, i) => {
              const on = open === i;
              const pid = `${base}-a${i}`;
              return (
                <div key={f.q} className="faq-item">
                  <h3>
                    <button type="button" className="faq-q" aria-expanded={on} aria-controls={pid} onClick={() => setOpen(on ? null : i)}>
                      {f.q}
                      <span className="faq-q__icon"><Plus className="h-4 w-4" aria-hidden /></span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {on && (
                      <motion.div
                        id={pid}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-[60ch] pb-6 text-muted">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        <Reveal className="lg:col-span-5">
          <div className="on-green relative overflow-hidden rounded-[32px] p-8 sm:p-10 lg:sticky lg:top-[calc(var(--nav-h)+32px)]">
            <Edge position="top" color="var(--color-paper)" variant={1} />
            <p className="display mt-6 text-[2.25rem] leading-[1.02]">Ask a desk on <span className="accent-word">WhatsApp</span></p>
            <p className="lead mt-4">The same Wayanad team that plans the trips answers the questions.</p>
            <ul className="mt-8 grid gap-3">
              {desks.map((d) => (
                <li key={d.wa}>
                  <a href={waLink(d.wa, "Hi CARLOZ, I have a question about a Kerala trip.")} target="_blank" rel="noopener" className="group flex min-h-[72px] items-center gap-4 rounded-2xl bg-green-900/50 px-5 transition-colors duration-300 hover:bg-green-900">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#25d366] text-white transition-transform duration-500 ease-[var(--ease-spring)] group-hover:scale-110">
                      <WhatsAppIcon className="h-6 w-6" />
                    </span>
                    <span className="flex flex-col leading-tight">
                      <span className="text-[0.875rem] text-on-green-muted">{d.role}</span>
                      <span className="tnum text-[1.25rem] font-semibold">{d.display}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
