"use client";
import { useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import { DishCard } from "./DishCard";
import { dishes, type Dish } from "@/lib/data";

type Filter = { id: string; label: string; test: (d: Dish) => boolean };

const FILTERS: Filter[] = [
  { id: "all", label: "All", test: () => true },
  { id: "veg", label: "Veg", test: (d) => d.veg },
  { id: "non", label: "Non-veg", test: (d) => !d.veg },
  { id: "seafood", label: "Seafood", test: (d) => d.group === "seafood" },
  { id: "sweet", label: "Sweets and snacks", test: (d) => d.group === "sweet" },
  { id: "drink", label: "Drinks", test: (d) => d.group === "drink" },
];

/** Every dish, filterable: all, vegetarian, non-vegetarian, seafood, sweets and snacks, drinks. */
export function FoodMenu() {
  const reduce = useReducedMotion();
  const [f, setF] = useState("all");
  const filter = FILTERS.find((x) => x.id === f) ?? FILTERS[0];
  const list = useMemo(() => dishes.filter(filter.test), [filter]);

  return (
    <LayoutGroup>
      <div className="pkg-filters" role="group" aria-label="Show dishes">
        {FILTERS.map((x) => (
          <button key={x.id} type="button" className="pkg-pill" aria-pressed={f === x.id} onClick={() => setF(x.id)}>
            {f === x.id && <motion.span layoutId="food-pill" className="pkg-pill__bg" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
            <span className="relative">
              {x.label} <span className="tnum opacity-60">{dishes.filter(x.test).length}</span>
            </span>
          </button>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">{list.length} dishes shown</p>

      <motion.ul layout={!reduce} className="dish-grid">
        <AnimatePresence mode="popLayout" initial={false}>
          {list.map((d, i) => (
            <motion.li
              key={d.slug}
              layout={!reduce}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <DishCard dish={d} eager={i < 6} sizes="(min-width: 1024px) 410px, (min-width: 600px) 46vw, 92vw" />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </LayoutGroup>
  );
}
