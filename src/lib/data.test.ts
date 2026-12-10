import { describe, expect, it } from "vitest";
import { dishes, districts, journeys, keralaMap, photos, site } from "./data";

describe("site data", () => {
  it("has all 14 districts, each with a map shape and a photograph", () => {
    expect(districts).toHaveLength(14);
    const shapes = new Set(keralaMap.districts.map((s) => s.name));
    for (const d of districts) {
      expect(shapes.has(d.name)).toBe(true);
      expect(photos[d.photo], d.photo).toBeDefined();
      expect(d.mustSee.length).toBeGreaterThanOrEqual(3);
    }
  });

  it("points every journey, way, chapter and stay at a registered photograph", () => {
    const slugs = [
      ...site.hero.photos,
      ...journeys.map((j) => j.photo),
      ...site.ways.map((w) => w.photo),
      ...site.chapters.map((c) => c.photo),
      ...site.stays.map((s) => s.photo),
      ...dishes.map((d) => d.photo),
    ];
    for (const s of slugs) expect(photos[s], s).toBeDefined();
  });

  it("lists every dish with a Malayalam name and a district that exists", () => {
    expect(dishes.length).toBeGreaterThanOrEqual(20);
    for (const d of dishes) {
      expect(d.ml.length, d.slug).toBeGreaterThan(0);
      if (d.district) expect(districts.some((x) => x.slug === d.district), d.slug).toBe(true);
    }
  });

  it("has twelve months of seasons", () => {
    expect(site.seasons.map((s) => s.month)[0]).toBe("January");
    expect(site.seasons).toHaveLength(12);
  });
});
