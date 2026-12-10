"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AlertCircle, ArrowRight, Check } from "lucide-react";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { primaryDesk, site } from "@/lib/data";
import { openWhatsApp, tripMessage, waLink, type TripRequest } from "@/lib/whatsapp";
import { PLAN_EVENT } from "@/lib/plan";

const STARTS = ["Kochi airport (COK)", "Thiruvananthapuram airport (TRV)", "Kozhikode airport (CCJ)", "Kannur airport (CNN)", "A railway station", "Somewhere else"];

type Errors = Partial<Record<"name" | "dates" | "travellers", string>>;

/** The trip request: a few fields, sent as one WhatsApp message to the first desk. */
export function PlanForm() {
  const [req, setReq] = useState<TripRequest>({ interests: [] });
  const [errors, setErrors] = useState<Errors>({});
  const [flash, setFlash] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);
  const datesRef = useRef<HTMLInputElement>(null);
  const peopleRef = useRef<HTMLInputElement>(null);
  const flashTimer = useRef<number | undefined>(undefined);

  // a district, a journey or a month chosen elsewhere on the page lands in the form
  useEffect(() => {
    const on = (e: Event) => {
      const d = (e as CustomEvent<Partial<TripRequest>>).detail ?? {};
      // fills what is still empty and adds a note once; never overwrites what the visitor typed
      setReq((r) => {
        const notes = r.notes?.trim() ?? "";
        const note = d.notes?.trim();
        const addNote = !!note && !notes.split("\n").includes(note);
        return {
          ...r,
          name: r.name?.trim() ? r.name : d.name ?? r.name,
          dates: r.dates?.trim() ? r.dates : d.dates ?? r.dates,
          travellers: r.travellers?.trim() ? r.travellers : d.travellers ?? r.travellers,
          start: r.start || d.start,
          interests: d.interests ? Array.from(new Set([...(r.interests ?? []), ...d.interests])) : r.interests,
          notes: addNote ? (notes ? `${notes}\n${note}` : note) : r.notes,
        };
      });
      setFlash(true);
      window.clearTimeout(flashTimer.current);
      flashTimer.current = window.setTimeout(() => setFlash(false), 1600);
    };
    window.addEventListener(PLAN_EVENT, on);
    return () => {
      window.removeEventListener(PLAN_EVENT, on);
      window.clearTimeout(flashTimer.current);
    };
  }, []);

  const set = (k: keyof TripRequest) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setReq((r) => ({ ...r, [k]: e.target.value }));
    if (k in errors) setErrors((x) => ({ ...x, [k]: undefined }));
  };

  const toggle = (v: string) =>
    setReq((r) => {
      const has = r.interests?.includes(v);
      return { ...r, interests: has ? r.interests!.filter((x) => x !== v) : [...(r.interests ?? []), v] };
    });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Errors = {};
    if (!req.name?.trim()) next.name = "Write the name the trip is for.";
    if (!req.dates?.trim()) next.dates = "Write when you arrive and leave, even roughly.";
    if (!req.travellers?.trim()) next.travellers = "Write how many people are travelling.";
    setErrors(next);
    const first = (["name", "dates", "travellers"] as const).find((k) => next[k]);
    if (first) {
      ({ name: nameRef, dates: datesRef, travellers: peopleRef })[first].current?.focus();
      return;
    }
    openWhatsApp(waLink(primaryDesk.wa, tripMessage(req)));
  };

  return (
    <section className="section" id="plan" aria-labelledby="plan-h">
      <div className="wrap grid gap-8 lg:grid-cols-12 lg:gap-6">
        <Reveal className="relative overflow-hidden rounded-[32px] lg:col-span-5">
          <div className="photo absolute inset-0 !rounded-none">
            <Photo slug="ashtamudi-chinese-net" sizes="(min-width: 1024px) 1500px, 150vw" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-green-900/95 via-green-900/80 to-green-900/25 lg:via-green-900/35 lg:to-transparent" />
          <div className="relative flex min-h-[340px] flex-col justify-end p-8 text-on-green lg:h-full lg:min-h-[640px] lg:p-10">
            <p className="script text-[2.6rem] leading-none text-turmeric">Namaskaram!</p>
            <p className="display mt-2 text-[clamp(1.9rem,1.4rem+1.6vw,2.75rem)] leading-[1.02]">Where in Kerala shall we start?</p>
            <ol className="mt-6 grid gap-3 text-[0.9688rem]">
              {site.steps.map((s, i) => (
                <li key={s.title} className="flex items-start gap-3">
                  <span className="tnum grid h-7 w-7 shrink-0 place-items-center rounded-full bg-turmeric text-[0.8125rem] font-bold text-ink">{i + 1}</span>
                  <span><b className="font-semibold">{s.title}.</b> <span className="text-on-green/80">{s.line}</span></span>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>

        <Reveal className="lg:col-span-7">
          <form noValidate onSubmit={submit} className={`plan-card ${flash ? "is-flash" : ""}`} aria-labelledby="plan-h">
            <h2 id="plan-h" className="display h2">
              Send your dates, <span className="accent-word">get a day-by-day plan</span>
            </h2>
            <p className="mt-4 text-muted">A desk replies on WhatsApp with the route, the stays, the vehicle and a written quote. Nothing is booked until you say yes.</p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <TextField id="pf-name" label="Your name" autoComplete="name" value={req.name ?? ""} onChange={set("name")} error={errors.name} inputRef={nameRef} className="sm:col-span-2" />
              <TextField id="pf-dates" label="Travel dates" placeholder="For example, 12 to 18 January" value={req.dates ?? ""} onChange={set("dates")} error={errors.dates} inputRef={datesRef} />
              <TextField id="pf-people" label="Travellers" placeholder="For example, 2 adults, 1 child" value={req.travellers ?? ""} onChange={set("travellers")} error={errors.travellers} inputRef={peopleRef} />
              <div className="field sm:col-span-2">
                <label htmlFor="pf-start">Starting from</label>
                <select id="pf-start" className="input" value={req.start ?? ""} onChange={set("start")}>
                  <option value="">Not decided yet</option>
                  {STARTS.map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
              <fieldset className="field sm:col-span-2">
                <legend className="mb-2">What you want to see</legend>
                <div className="flex flex-wrap gap-2">
                  {site.interests.map((x) => {
                    const on = req.interests?.includes(x) ?? false;
                    return (
                      <label key={x} className="chip">
                        <input type="checkbox" checked={on} onChange={() => toggle(x)} />
                        <span>{on && <Check className="h-4 w-4" aria-hidden />}{x}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
              <div className="field sm:col-span-2">
                <label htmlFor="pf-notes">Anything else</label>
                <textarea id="pf-notes" rows={3} className="input resize-y" placeholder="A place you must see, a budget, a vehicle you prefer" value={req.notes ?? ""} onChange={set("notes")} />
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <button type="submit" className="btn">
                <WhatsAppIcon className="h-5 w-5" /> Plan my trip <ArrowRight className="btn__arrow h-[18px] w-[18px]" aria-hidden />
              </button>
              <p className="text-[0.875rem] text-muted">Opens WhatsApp with your details filled in, ready to send to {primaryDesk.display}.</p>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function TextField({ id, label, value, onChange, error, inputRef, placeholder, autoComplete, inputMode, className }: {
  id: string;
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  inputRef: React.RefObject<HTMLInputElement | null>;
  placeholder?: string;
  autoComplete?: string;
  inputMode?: "numeric" | "text";
  className?: string;
}) {
  const err = `${id}-err`;
  return (
    <div className={`field ${className ?? ""}`}>
      <label htmlFor={id}>{label}</label>
      <input
        ref={inputRef}
        id={id}
        className="input"
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete ?? "off"}
        inputMode={inputMode}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? err : undefined}
        required
      />
      <AnimatePresence>
        {error && (
          <motion.p id={err} className="field-error" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <AlertCircle className="h-4 w-4" aria-hidden /> {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
