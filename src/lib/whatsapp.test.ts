import { describe, expect, it } from "vitest";
import { tripMessage, waLink } from "./whatsapp";

describe("tripMessage", () => {
  it("keeps only the fields that were filled in, in order", () => {
    const msg = tripMessage({ name: " Anu ", dates: "12 to 18 Jan", travellers: "", interests: ["Food", "Backwaters"] });
    expect(msg.split("\n")).toEqual([
      "Hi CARLOZ, I would like to plan a Kerala trip.",
      "Name: Anu",
      "Dates: 12 to 18 Jan",
      "Interests: Food, Backwaters",
    ]);
  });

  it("is just the greeting when nothing is filled in", () => {
    expect(tripMessage({})).toBe("Hi CARLOZ, I would like to plan a Kerala trip.");
  });
});

describe("waLink", () => {
  it("strips everything but digits from the number and encodes the text", () => {
    expect(waLink("+91 62388 13608", "Hi & bye\nok")).toBe("https://wa.me/916238813608?text=Hi%20%26%20bye%0Aok");
  });
});
