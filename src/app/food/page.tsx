import type { Metadata } from "next";
import { baseOpenGraph } from "@/lib/meta";
import Link from "next/link";
import { ArrowDown, ArrowRight, Clock, MapPin, Soup, Flame, ClipboardList } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ActionBar } from "@/components/ActionBar";
import { Photo } from "@/components/Photo";
import { Edge } from "@/components/Edge";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { FoodMenu } from "@/components/FoodMenu";
import { dishes, journeys, photo, primaryDesk } from "@/lib/data";
import { waLink } from "@/lib/whatsapp";

const title = "Kerala food: 21 dishes to eat on your trip";
const description =
  "Sadya on a banana leaf, appam and stew, Thalassery biryani, karimeen fry, Kozhikode halwa and more: what to eat in Kerala, vegetarian and non-vegetarian, and where each dish is best.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { ...baseOpenGraph, title, description, images: [photo("aranmula-valla-sadhya").sizes["1280"] ?? photo("aranmula-valla-sadhya").src] },
};

const TIPS = [
  { icon: Soup, title: "Lunch is “meals”", line: "Rice with refills of curry, often on a banana leaf, served from around noon in most local restaurants." },
  { icon: Flame, title: "Less spice, please", line: "Ask for erivu kurachu (എരിവ് കുറച്ച്) and the kitchen will go easy on the chilli." },
  { icon: ClipboardList, title: "Tell us your diet", line: "Vegetarian, no beef, no seafood or an allergy: say so when you plan and we build the food stops around it." },
];

export default function FoodPage() {
  const trail = journeys.find((j) => j.slug === "kerala-food-trail");
  const ask = waLink(primaryDesk.wa, "Hi CARLOZ, I would like to plan a Kerala food trail.");
  const veg = dishes.filter((d) => d.veg).length;

  return (
    <>
      <SiteHeader base="/" onDark />
      <main id="main">
        <section id="top" className="food-hero" aria-labelledby="food-h" data-enter>
          <div className="photo food-hero__photo">
            <Photo slug="aranmula-valla-sadhya" priority sizes="100vw" />
          </div>
          <div className="food-hero__shade" />
          <div className="wrap food-hero__body">
            <h1 id="food-h" className="display food-hero__title" data-rise="" style={{ ["--d" as string]: "60ms" }}>
              Kerala food:
              <br />
              <span className="accent-word">{dishes.length} dishes</span> worth the trip
            </h1>
            <p className="food-hero__lead" data-rise="" style={{ ["--d" as string]: "160ms" }}>
              From a sadya on a banana leaf to Thalassery biryani and karimeen fried by the backwaters. What to eat, {veg} of it
              vegetarian, and where each dish is best.
            </p>
            <div className="mt-8 flex flex-wrap gap-3" data-rise="" style={{ ["--d" as string]: "260ms" }}>
              <a className="btn btn--turmeric" href={ask} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="h-5 w-5" /> Plan a food trail
              </a>
              <a className="btn btn--light" href="#dishes">
                See the dishes <ArrowDown className="btn__arrow h-[18px] w-[18px]" aria-hidden />
              </a>
            </div>
          </div>
        </section>

        <section id="dishes" className="section scroll-mt-20" aria-labelledby="dishes-h">
          <div className="wrap">
            <div className="max-w-[46rem]">
              <h2 id="dishes-h" className="display h2">What to eat <span className="accent-word">in Kerala</span></h2>
              <p className="lead mt-5">
                Breakfasts built on rice and coconut, curries soured with kudampuli, fish straight from the backwaters, and sweets
                fried in coconut oil. Pick what you are hungry for.
              </p>
            </div>
            <div className="mt-2">
              <FoodMenu />
            </div>
          </div>
        </section>

        <section className="section on-green relative bg-green" aria-labelledby="trail-h">
          <Edge position="top" color="var(--color-mist)" />
          <div className="wrap grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-8">
            <div className="photo aspect-[4/3] lg:col-span-6">
              <Photo slug="kozhikode-halwa-shop" sizes="(min-width: 1024px) 620px, 100vw" />
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <h2 id="trail-h" className="display h2">{trail?.name ?? "A food trail through Kerala"}</h2>
              {trail && (
                <p className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 font-semibold text-on-green">
                  <span className="inline-flex items-center gap-2"><Clock className="h-[18px] w-[18px] text-turmeric" aria-hidden /> {trail.days} days</span>
                  <span className="inline-flex items-center gap-2"><MapPin className="h-[18px] w-[18px] text-turmeric" aria-hidden /> {trail.route}</span>
                </p>
              )}
              <p className="lead mt-4 !text-on-green-muted">
                {trail?.line} We change the stops to fit your diet and your dates, then quote on WhatsApp.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a className="btn btn--turmeric" href={ask} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon className="h-5 w-5" /> Plan this food trail
                </a>
                <Link className="btn btn--light" href="/#packages">
                  All tour packages <ArrowRight className="btn__arrow h-[18px] w-[18px]" aria-hidden />
                </Link>
              </div>
            </div>
          </div>

          <div className="wrap mt-16 lg:mt-20">
            <h3 className="h3 text-on-green">Good to know before you eat</h3>
            <ul className="mt-6 grid gap-4 md:grid-cols-3">
              {TIPS.map(({ icon: Icon, title, line }) => (
                <li key={title} className="food-tip">
                  <Icon className="h-6 w-6 text-turmeric" aria-hidden />
                  <p className="mt-4 text-[1.125rem] font-semibold text-on-green">{title}</p>
                  <p className="mt-2 text-on-green-muted">{line}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <SiteFooter base="/" above="var(--color-green)" />
      <ActionBar base="/" />
    </>
  );
}
