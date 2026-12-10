"use client";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Pause, Play } from "lucide-react";
import { Photo } from "./Photo";
import { TripPlanner } from "./TripPlanner";
import { site } from "@/lib/data";

export const STATS = [
  { n: "14", label: "districts we plan in" },
  { n: "8", label: "routes to start from" },
  { n: "4–20+", label: "seats, with our drivers" },
  { n: "2.58 cr", label: "visitors to Kerala in 2025" },
];

const MARKS = ["All 14 districts", "Our own drivers", "Stays we know"];

/** how long each photograph holds before the next one dissolves in */
const HOLD_MS = 6500;

/**
 * The first screen: Kerala's wild side in three photographs (spotted deer, the great hornbill, a Malabar giant
 * squirrel) that dissolve into each other while each slowly settles from a gentle zoom.
 * Laptop: the words on clean forest green at the left; the photographs fill a full-height panel at the right
 * that melts into the green, so the animals stay sharp with nothing laid over them.
 * Phone: the photographs sit whole at the top; the words and the planner follow on the same green.
 */
export function Hero() {
  const reduce = useReducedMotion();
  const photos = site.hero.photos;
  const photoRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const [onScreen, setOnScreen] = useState(true);
  const [retry, setRetry] = useState(0);

  // the photographs drift slower than the page as you scroll away
  useEffect(() => {
    if (reduce || !photoRef.current || !sectionRef.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.to(photoRef.current, {
        yPercent: 10,
        ease: "none",
        scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "bottom top", scrub: true },
      });
    });
    return () => ctx.revert();
  }, [reduce]);

  // only change photographs while the hero is on screen and the tab is in front
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    let seen = true;
    let shown = !document.hidden;
    const update = () => setOnScreen(seen && shown);
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; update(); }, { threshold: 0.15 });
    io.observe(el);
    const onVis = () => { shown = !document.hidden; update(); };
    document.addEventListener("visibilitychange", onVis);
    return () => { io.disconnect(); document.removeEventListener("visibilitychange", onVis); };
  }, []);

  // the next photograph dissolves in once it has loaded; the loading screen's time is added to the first hold
  useEffect(() => {
    if (reduce || paused || !onScreen || photos.length < 2 || retry > 10) return;
    const intro = document.documentElement.classList.contains("intro") ? 2400 : 0;
    const t = window.setTimeout(() => {
      // the next photograph that has loaded; one that failed or is still loading is passed over
      for (let k = 1; k < photos.length; k++) {
        const next = (active + k) % photos.length;
        const img = slideRefs.current[next]?.querySelector("img");
        if (img && img.complete && img.naturalWidth > 0) {
          setPrev(active);
          setActive(next);
          setRetry(0);
          return;
        }
      }
      setRetry((r) => r + 1);
    }, retry > 0 ? 1200 : HOLD_MS + intro);
    return () => window.clearTimeout(t);
  }, [active, paused, onScreen, reduce, retry, photos.length]);

  // the entrance is CSS (data-rise), so the hero shows whole even when a script fails
  const up = (ms: number) => ({ "data-rise": "", style: { ["--d" as string]: `${ms}ms` } });
  const { h1, accent, lead } = site.hero;
  const head = h1.slice(0, h1.indexOf(accent)).trim();

  return (
    <section ref={sectionRef} id="top" className={`hero${paused ? " is-paused" : ""}`} aria-labelledby="hero-h" data-enter>
      <div className="hero__media">
        <div ref={photoRef} className="hero__photo">
          {photos.map((slug, i) => (
            <div
              key={slug}
              ref={(el) => { slideRefs.current[i] = el; }}
              className={`hero__slide${i === active ? " is-on" : ""}${i === prev ? " is-prev" : ""}`}
              data-photo={slug}
              aria-hidden={i === active ? undefined : true}
            >
              <Photo
                slug={slug}
                priority={i === 0}
                focus="var(--hero-focus)"
                sizes="(min-width: 1024px) max(64vw, 152vh), (min-width: 640px) 100vw, 136vw"
              />
            </div>
          ))}
        </div>
        <div className="hero__shade" />
        {!reduce && photos.length > 1 && (
          <button
            type="button"
            className="hero__pause"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Play the photographs" : "Pause the photographs"}
          >
            {paused ? <Play aria-hidden /> : <Pause aria-hidden />}
          </button>
        )}
      </div>

      <div className="wrap hero__body">
        <div className="hero__copy">
          <h1 id="hero-h" className="display hero__title" {...up(60)}>
            {head} <br className="hidden sm:inline" /><span className="accent-word">{accent}</span>
          </h1>
          <p className="hero__lead" {...up(160)}>{lead}</p>
          <ul className="hero__marks" aria-label="What every trip includes" {...up(240)}>
            {MARKS.map((m) => <li key={m}>{m}</li>)}
          </ul>
          <a href="#districts" className="hero__link link-arrow" {...up(300)}>
            See all 14 districts <ArrowRight className="h-[18px] w-[18px]" aria-hidden />
          </a>
        </div>

        <div className="hero__plan" {...up(360)}>
          <TripPlanner />
        </div>
        <p className="sr-only">Visitor figure: {site.stats.source}.</p>
      </div>
    </section>
  );
}
