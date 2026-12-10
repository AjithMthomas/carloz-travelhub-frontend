import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DishCard } from "./DishCard";
import { Edge } from "./Edge";
import { dishes } from "@/lib/data";

const PICKS = ["sadya", "thalassery-biryani", "karimeen-fry", "appam-stew", "meen-curry", "pazham-pori", "kozhikode-halwa", "puttu-kadala"];

/** The home page's taste of Kerala food: eight dishes, and the way into the full food page. */
export function FoodTeaser() {
  const list = PICKS.map((s) => dishes.find((d) => d.slug === s)).filter((d) => d !== undefined);
  return (
    <section id="food" className="section on-green relative bg-green" aria-labelledby="food-teaser-h">
      <Edge position="top" color="var(--color-mist)" />
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <div className="max-w-[42rem]">
            <h2 id="food-teaser-h" className="display h2">Kerala <span className="accent-word">on a plate</span></h2>
            <p className="lead mt-5">
              A sadya on a banana leaf, Thalassery biryani, karimeen fried by the backwaters and halwa sold by the slab. Tell us
              what you like to eat and we plan the stops around it.
            </p>
          </div>
          <Link href="/food/" className="link-arrow food-teaser__all">
            See all {dishes.length} dishes <ArrowRight className="h-[18px] w-[18px]" aria-hidden />
          </Link>
        </div>
      </div>
      <ul className="food-rail rail" aria-label="Kerala dishes">
        {list.map((d) => (
          <li key={d.slug}>
            <Link href="/food/" className="block h-full rounded-[var(--radius-card)] lift" aria-label={`${d.name}, on the Kerala food page`}>
              <DishCard dish={d} compact eager sizes="(min-width: 1024px) 300px, 78vw" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
