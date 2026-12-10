import { SiteHeader } from "@/components/SiteHeader";
import { Hero } from "@/components/Hero";
import { Ways } from "@/components/Ways";
import { Steps } from "@/components/Steps";
import { KeralaMap } from "@/components/KeralaMap";
import { Packages } from "@/components/Packages";
import { Experiences } from "@/components/Experiences";
import { WhyUs } from "@/components/WhyUs";
import { Vehicles } from "@/components/Vehicles";
import { Stays } from "@/components/Stays";
import { Seasons } from "@/components/Seasons";
import { Questions } from "@/components/Questions";
import { PlanForm } from "@/components/PlanForm";
import { SiteFooter } from "@/components/SiteFooter";
import { ActionBar } from "@/components/ActionBar";
import { IntroLoader } from "@/components/IntroLoader";
import { FoodTeaser } from "@/components/FoodTeaser";

export default function Home() {
  return (
    <>
      <IntroLoader />
      <SiteHeader onDark />
      <main id="main">
        <Hero />
        <Ways />
        <Steps />
        <KeralaMap />
        <Packages />
        <Experiences />
        <FoodTeaser />
        <WhyUs />
        <Vehicles />
        <Stays />
        <Seasons />
        <Questions />
        <PlanForm />
      </main>
      <SiteFooter />
      <ActionBar />
    </>
  );
}
