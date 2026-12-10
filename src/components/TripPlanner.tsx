"use client";
import { useState } from "react";
import { CalendarDays, ChevronDown, MapPin, Users } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { districts, primaryDesk, site } from "@/lib/data";
import { waLink } from "@/lib/whatsapp";

const TRAVELLERS = ["1", "2", "3", "4", "5 to 6", "7 to 12", "13 to 20", "More than 20"];

/** The hero's planner: where, when and how many, sent straight to a desk on WhatsApp. */
export function TripPlanner() {
  const [where, setWhere] = useState("Anywhere in Kerala");
  const [when, setWhen] = useState("Not sure yet");
  const [who, setWho] = useState("2");

  const text = [
    "Hi CARLOZ, I would like to plan a Kerala trip.",
    `Where: ${where}`,
    `When: ${when}`,
    `Travellers: ${who}`,
  ].join("\n");

  return (
    <form
      className="planner"
      action={`https://wa.me/${primaryDesk.wa}`}
      method="get"
      target="_blank"
      onSubmit={(e) => {
        e.preventDefault();
        window.open(waLink(primaryDesk.wa, text), "_blank", "noopener");
      }}
      aria-label="Plan a trip"
    >
      <input type="hidden" name="text" value={text} />
      <Field icon={<MapPin className="h-5 w-5" aria-hidden />} label="Where to" id="pl-where">
        <select id="pl-where" value={where} onChange={(e) => setWhere(e.target.value)}>
          <option>Anywhere in Kerala</option>
          <optgroup label="Regions">
            <option>Malabar, the north</option>
            <option>Central Kerala</option>
            <option>South Kerala</option>
          </optgroup>
          <optgroup label="Districts">
            {districts.map((d) => (
              <option key={d.slug}>{d.name}</option>
            ))}
          </optgroup>
        </select>
      </Field>
      <Field icon={<CalendarDays className="h-5 w-5" aria-hidden />} label="When" id="pl-when">
        <select id="pl-when" value={when} onChange={(e) => setWhen(e.target.value)}>
          <option>Not sure yet</option>
          {site.seasons.map((s) => (
            <option key={s.month}>{s.month}</option>
          ))}
        </select>
      </Field>
      <Field icon={<Users className="h-5 w-5" aria-hidden />} label="Travellers" id="pl-who">
        <select id="pl-who" value={who} onChange={(e) => setWho(e.target.value)}>
          {TRAVELLERS.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </Field>
      <button type="submit" className="btn planner__go">
        <WhatsAppIcon className="h-5 w-5" /> Plan my trip
      </button>
    </form>
  );
}

function Field({ icon, label, id, children }: { icon: React.ReactNode; label: string; id: string; children: React.ReactNode }) {
  return (
    <div className="planner__field">
      <span className="planner__icon" aria-hidden>{icon}</span>
      <label htmlFor={id} className="planner__label">{label}</label>
      {children}
      <ChevronDown className="planner__chev" aria-hidden />
    </div>
  );
}
