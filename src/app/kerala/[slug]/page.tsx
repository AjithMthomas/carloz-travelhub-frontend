import type { Metadata } from "next";
import { baseOpenGraph } from "@/lib/meta";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CalendarDays, Compass, MapPin, Sparkles, UtensilsCrossed } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ActionBar } from "@/components/ActionBar";
import { Photo } from "@/components/Photo";
import { Edge } from "@/components/Edge";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { districts, journeys, keralaMap, photo, primaryDesk } from "@/lib/data";
import { waLink } from "@/lib/whatsapp";

/** Which of the eight routes pass through each district. */
const ROUTES: Record<string, string[]> = {
  kasaragod: ["malabar-coast-and-theyyam", "kerala-end-to-end"],
  kannur: ["malabar-coast-and-theyyam", "kerala-food-trail", "kerala-end-to-end"],
  wayanad: ["wayanad-hills-weekend", "malabar-coast-and-theyyam", "adventure-kerala", "wayanad-coorg-ooty"],
  kozhikode: ["malabar-coast-and-theyyam", "kerala-food-trail", "wayanad-hills-weekend"],
  ernakulam: ["backwaters-and-high-ranges", "kerala-food-trail", "kerala-end-to-end"],
  idukki: ["backwaters-and-high-ranges", "adventure-kerala", "kerala-end-to-end"],
  kottayam: ["kerala-food-trail", "monsoon-ayurveda"],
  alappuzha: ["backwaters-and-high-ranges", "kerala-end-to-end"],
  thiruvananthapuram: ["adventure-kerala", "monsoon-ayurveda", "kerala-end-to-end"],
};

const REGION: Record<string, string> = { Malabar: "North Kerala, the Malabar coast and hills", Central: "Central Kerala", South: "South Kerala" };

export function generateStaticParams() {
  return districts.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const d = districts.find((x) => x.slug === slug);
  if (!d) return {};
  const title = `${d.name} travel guide`;
  const description = `${d.line} What to see in ${d.name}, the place most visitors miss, what to eat and the best months to go.`;
  return {
    title,
    description,
    openGraph: { ...baseOpenGraph, title, description, images: [photo(d.photo).sizes["1280"] ?? photo(d.photo).src] },
  };
}

export default async function DistrictPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = districts.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const d = districts[i];
  const prev = districts[(i - 1 + districts.length) % districts.length];
  const next = districts[(i + 1) % districts.length];
  const routes = (ROUTES[d.slug] ?? []).map((s) => journeys.find((j) => j.slug === s)).filter((j) => j !== undefined);
  const ask = waLink(primaryDesk.wa, `Hi CARLOZ, I would like to plan a trip that includes ${d.name}.`);
  const shape = keralaMap.districts.find((s) => s.name === d.name);
  const [, , vbw, vbh] = keralaMap.viewBox;

  return (
    <>
      <SiteHeader base="/" onDark />
      <main id="main">
        <section id="top" className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-green-900 text-on-green" aria-labelledby="d-h">
          <div className="photo absolute inset-0 !rounded-none">
            <Photo slug={d.photo} priority sizes="100vw" />
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(6_42_33/0.55)_0%,rgb(6_42_33/0)_28%,rgb(6_42_33/0.55)_62%,rgb(6_42_33/0.92)_100%)]" />
          <div className="wrap relative pb-16 pt-32 lg:pb-20">
            <nav aria-label="Breadcrumb" className="text-[0.9375rem] text-on-green/85">
              <Link className="footer-inline" href="/#districts">Kerala</Link> <span aria-hidden>/</span> {REGION[d.region]}
            </nav>
            <h1 id="d-h" className="display mt-4 text-[clamp(3rem,1.6rem+6vw,7rem)] leading-[0.92]">
              {d.name} <span className="ml text-[0.42em] text-turmeric" lang="ml">{d.ml}</span>
            </h1>
            <p className="lead mt-5 max-w-[40rem] !text-on-green/90">{d.line}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className="btn btn--turmeric" href={ask} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="h-5 w-5" /> Plan a {d.name} trip
              </a>
              <Link className="btn btn--light" href="/#districts">All 14 districts</Link>
            </div>
          </div>
        </section>

        <section className="section" aria-labelledby="see-h">
          <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <h2 id="see-h" className="display h2">What to see in <span className="accent-word">{d.name}</span></h2>
              <ol className="mt-10 grid gap-3 sm:grid-cols-2">
                {d.mustSee.map((m, k) => (
                  <li key={m} className="flex items-start gap-4 rounded-[var(--radius-card)] bg-paper p-5 shadow-[0_0_0_1px_rgb(15_42_34/0.06)]">
                    <span className="tnum grid h-10 w-10 shrink-0 place-items-center rounded-full bg-green text-[0.9375rem] font-bold text-on-green">{k + 1}</span>
                    <span className="pt-2 font-medium leading-snug">{m}</span>
                  </li>
                ))}
              </ol>

              <div id="hidden" className="mt-6 scroll-mt-28 rounded-[var(--radius-card)] bg-turmeric p-7 text-ink">
                <p className="flex items-center gap-2 font-semibold"><Compass className="h-5 w-5" aria-hidden /> The one most visitors miss</p>
                <p className="display mt-3 text-[clamp(1.75rem,1.3rem+1.4vw,2.5rem)] leading-none">{d.hidden.name}</p>
                <p className="mt-3 max-w-[48ch] text-ink/80">{d.hidden.line}</p>
              </div>

              <div className="mt-10 grid gap-8 sm:grid-cols-2">
                <div>
                  <h3 className="flex items-center gap-2 text-[1.125rem] font-semibold"><UtensilsCrossed className="h-5 w-5 text-green" aria-hidden /> What to eat</h3>
                  <ul className="mt-3 grid gap-2 text-muted">{d.eat.map((x) => <li key={x} className="flex gap-2"><span className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-turmeric" />{x}</li>)}</ul>
                </div>
                <div>
                  <h3 className="flex items-center gap-2 text-[1.125rem] font-semibold"><Sparkles className="h-5 w-5 text-green" aria-hidden /> What to do</h3>
                  <ul className="mt-3 grid gap-2 text-muted">{d.do.map((x) => <li key={x} className="flex gap-2"><span className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-turmeric" />{x}</li>)}</ul>
                </div>
              </div>
            </div>

            <aside className="lg:col-span-4 lg:col-start-9">
              <div className="sticky top-28 grid gap-4">
                <div className="relative overflow-hidden rounded-[var(--radius-card)] bg-green p-6 text-on-green">
                  <p className="font-semibold">Where it is</p>
                  {shape && (
                    <svg viewBox={`0 0 ${vbw} ${vbh}`} className="mx-auto mt-4 h-[340px] w-auto" role="img" aria-label={`Map of Kerala with ${d.name} marked`}>
                      {keralaMap.districts.map((s) => (
                        <path key={s.name} d={s.d} fillRule="evenodd" fill={s.name === d.name ? "var(--color-turmeric)" : "rgb(243 244 238 / 0.16)"} stroke="var(--color-green)" strokeWidth={2} />
                      ))}
                      <circle cx={shape.lx} cy={shape.ly} r={9} fill="var(--color-ink)" />
                    </svg>
                  )}
                  <p className="mt-4 flex items-center gap-2 text-on-green-muted"><MapPin className="h-4 w-4" aria-hidden /> {REGION[d.region]}</p>
                </div>
                <div className="rounded-[var(--radius-card)] bg-paper p-6 shadow-[0_0_0_1px_rgb(15_42_34/0.06)]">
                  <p className="flex items-center gap-2 font-semibold"><CalendarDays className="h-5 w-5 text-green" aria-hidden /> When to go</p>
                  <p className="mt-2 text-muted">{d.months}</p>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {routes.length > 0 && (
          <section className="section bg-paper" aria-labelledby="routes-h">
            <div className="wrap">
              <h2 id="routes-h" className="display h2">Routes through <span className="accent-word">{d.name}</span></h2>
              <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {routes.map((j) => (
                  <li key={j.slug}>
                    <Link href="/#packages" className="pkg-card lift zoom-host block h-full">
                      <span className="photo block aspect-[4/3]">
                        <Photo slug={j.photo} sizes="(min-width: 1024px) 300px, (min-width: 640px) 45vw, 100vw" />
                      </span>
                      <span className="block p-5">
                        <span className="tag">{j.days} days</span>
                        <span className="h3 mt-3 block">{j.name}</span>
                        <span className="mt-2 block text-[0.9375rem] text-muted">{j.route}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section className="section on-green relative bg-green" aria-labelledby="more-h">
          <Edge position="top" color={routes.length > 0 ? "var(--color-paper)" : "var(--color-mist)"} />
          <div className="wrap grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <h2 id="more-h" className="display h2">Add {d.name} to a <span className="accent-word">Kerala route</span></h2>
              <p className="lead mt-5 max-w-[34rem] !text-on-green-muted">Send your dates. A desk replies on WhatsApp with a day-by-day plan, the stays and a vehicle with our driver.</p>
              <a className="btn btn--turmeric mt-8" href={ask} target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="h-5 w-5" /> Plan a {d.name} trip</a>
            </div>
            <nav aria-label="Other districts" className="grid gap-3 sm:grid-cols-2 lg:col-span-6">
              {[prev, next].map((x, k) => (
                <a key={x.slug} href={`/kerala/${x.slug}/`} className="district-next zoom-host group">
                  <span className="photo absolute inset-0 !rounded-[inherit]"><Photo slug={x.photo} sizes="(min-width: 1024px) 300px, 100vw" /></span>
                  <span className="absolute inset-0 bg-gradient-to-t from-green-900/90 via-green-900/30 to-transparent" />
                  <span className="relative mt-auto flex items-center gap-2 p-5 font-semibold">
                    {k === 0 && <ArrowLeft className="h-5 w-5 transition-transform group-hover:-translate-x-1" aria-hidden />}
                    <span className="flex flex-col"><span className="text-[0.8125rem] font-normal text-on-green-muted">{k === 0 ? "Previous district" : "Next district"}</span>{x.name}</span>
                    {k === 1 && <ArrowRight className="ml-auto h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden />}
                  </span>
                </a>
              ))}
            </nav>
          </div>
        </section>
      </main>
      <SiteFooter base="/" above="var(--color-green)" />
      <ActionBar base="/" />
    </>
  );
}
