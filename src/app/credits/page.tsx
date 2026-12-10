import type { Metadata } from "next";
import { TextPage } from "@/components/TextPage";
import { photos } from "@/lib/data";

export const metadata: Metadata = {
  title: "Credits",
  description: "The photographers and sources behind the photographs and the Kerala district map on this website.",
};

export default function Credits() {
  const list = Object.entries(photos).sort((a, b) => a[1].title.localeCompare(b[1].title));
  return (
    <TextPage title="Credits" lead="The photographs on this website come from Wikimedia Commons, used under the licences listed here.">
      <h2>Map</h2>
      <p>
        Kerala district boundaries from DataMeet (Census 2011), via the{" "}
        <a href="https://github.com/geohacker/kerala" target="_blank" rel="noopener noreferrer">geohacker/kerala</a> repository.
      </p>
      <h2>Photographs</h2>
      <ul className="credits-list">
        {list.map(([slug, p]) => (
          <li key={slug}>
            <a href={p.page} target="_blank" rel="noopener noreferrer">{p.title}</a>
            <span>
              {p.author}, <a href={p.licenceUrl} target="_blank" rel="noopener noreferrer">{p.licence}</a>
            </span>
          </li>
        ))}
      </ul>
    </TextPage>
  );
}
