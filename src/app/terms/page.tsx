import type { Metadata } from "next";
import { TextPage } from "@/components/TextPage";

export const metadata: Metadata = {
  title: "Terms",
  description: "How quotes, bookings and changes work when you plan a Kerala trip with CARLOZ Travel Hub.",
};

export default function Terms() {
  return (
    <TextPage title="Terms" lead="How a trip goes from a first message to a confirmed booking.">
      <h2>Quotes</h2>
      <p>Every trip is quoted in writing on WhatsApp for your dates, your group and your route. The routes on this website are starting points, not fixed packages, and carry no price until we quote them.</p>
      <h2>Bookings</h2>
      <p>Nothing is booked until you accept the written quote. The quote sets out what is included, the payment we need to confirm the stays and vehicle, and when the rest is due.</p>
      <h2>Changes and cancellations</h2>
      <p>Tell the desk on the same chat as early as you can. What a change or cancellation costs depends on the stays and partners on your route; the quote says what applies to your trip.</p>
      <h2>Vehicles and drivers</h2>
      <p>Every vehicle comes with a driver from our team. Driving hours, fuel, tolls and parking are set out in the quote.</p>
      <h2>Photographs on this website</h2>
      <p>The photographs show places in Kerala and are licensed from Wikimedia Commons; they are not pictures of a particular stay or vehicle you will book. See the credits page for each one.</p>
    </TextPage>
  );
}
