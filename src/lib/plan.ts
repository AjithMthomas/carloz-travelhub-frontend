import type { TripRequest } from "./whatsapp";

export const PLAN_EVENT = "carloz:plan";

/** Sent with true while the mobile menu is open, so smooth scrolling stops behind it. */
export const SCROLL_LOCK_EVENT = "carloz:scroll-lock";

/** Carry a choice (a district, a journey) into the trip form and bring the form into view. */
export function planTrip(detail: Partial<TripRequest>) {
  window.dispatchEvent(new CustomEvent<Partial<TripRequest>>(PLAN_EVENT, { detail }));
  const form = document.getElementById("plan");
  if (form) {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    form.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  } else {
    window.location.href = "/#plan";
  }
}
