import type { Metadata } from "next";
import { TextPage } from "@/components/TextPage";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What the CARLOZ Travel Hub website collects, and what happens to the trip details you send on WhatsApp.",
};

export default function Privacy() {
  return (
    <TextPage title="Privacy" lead="This website keeps nothing about you. Your trip details go to us only when you send them on WhatsApp.">
      <h2>What the website collects</h2>
      <p>The site has no accounts, no sign-in and no database. The trip form does not send anything to a server: it opens WhatsApp with your details written into a message, and nothing leaves your phone or computer until you press send there.</p>
      <h2>What we receive on WhatsApp</h2>
      <p>When you message a desk, we see your WhatsApp name and number and what you write: usually your name, dates, the number of travellers and what you want to see. We use it to plan and book your trip, and to stay in touch during it.</p>
      <h2>Who else sees it</h2>
      <p>To book your trip we pass the details a booking needs, such as names, dates and the number of guests, to the stays and partners on your route. We do not sell your details or use them for advertising.</p>
      <h2>WhatsApp</h2>
      <p>Messages are carried by WhatsApp, under WhatsApp&apos;s own privacy policy.</p>
      <h2>Asking us to delete your details</h2>
      <p>Message either desk and ask us to delete your chat and trip details, and we will.</p>
    </TextPage>
  );
}
