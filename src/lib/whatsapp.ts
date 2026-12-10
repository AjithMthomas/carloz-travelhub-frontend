export type TripRequest = {
  name?: string;
  dates?: string;
  travellers?: string;
  interests?: string[];
  start?: string;
  notes?: string;
};

const GREETING = "Hi CARLOZ, I would like to plan a Kerala trip.";

/** The message a trip request opens WhatsApp with: one line per field that was filled in. */
export function tripMessage(req: TripRequest): string {
  const lines = [GREETING];
  const add = (label: string, value?: string) => {
    const v = value?.trim();
    if (v) lines.push(`${label}: ${v}`);
  };
  add("Name", req.name);
  add("Dates", req.dates);
  add("Travellers", req.travellers);
  add("Starting from", req.start);
  if (req.interests && req.interests.length) lines.push(`Interests: ${req.interests.join(", ")}`);
  add("Notes", req.notes);
  return lines.join("\n");
}

/** Opens a WhatsApp link in a new tab; where pop-ups are blocked (in-app browsers), in this tab instead. */
export function openWhatsApp(url: string): void {
  const w = window.open(url, "_blank");
  if (w) w.opener = null;
  else window.location.assign(url);
}

/** A wa.me link to a desk with the text filled in. */
export function waLink(number: string, text: string): string {
  const digits = number.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}
