import Link from "next/link";
import { MapPin } from "lucide-react";
import { Photo } from "./Photo";
import { district, type Dish } from "@/lib/data";

/** The Indian food mark: a green dot in a square for vegetarian, a brown triangle for non-vegetarian. */
export function DietMark({ veg }: { veg: boolean }) {
  return (
    <span className={`diet ${veg ? "diet--veg" : "diet--non"}`}>
      <i aria-hidden="true" />
      {veg ? "Veg" : "Non-veg"}
    </span>
  );
}

/** One dish: a big photograph, its name in English and Malayalam, what it is, and where it is best. */
export function DishCard({ dish, sizes, eager = false, compact = false }: { dish: Dish; sizes: string; eager?: boolean; compact?: boolean }) {
  const d = dish.district ? district(dish.district) : undefined;
  return (
    <article className={`dish zoom-host${compact ? " dish--compact" : ""}`}>
      <div className="photo dish__photo">
        <Photo slug={dish.photo} alt={dish.name} sizes={sizes} eager={eager} />
        <DietMark veg={dish.veg} />
      </div>
      <div className="dish__body">
        <h3 className="display dish__name">{dish.name}</h3>
        <p className="ml dish__ml" lang="ml">{dish.ml}</p>
        {!compact && <p className="dish__line">{dish.line}</p>}
        {!compact &&
          (d ? (
            <Link className="dish__where dish__where--link" href={`/kerala/${d.slug}/`}>
              <MapPin aria-hidden /> <span>{dish.best}</span>
            </Link>
          ) : (
            <p className="dish__where">
              <MapPin aria-hidden /> <span>{dish.best}</span>
            </p>
          ))}
      </div>
    </article>
  );
}
