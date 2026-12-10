import siteJson from "@/data/site.json";
import districtsJson from "@/data/districts.json";
import photosJson from "@/data/photos.json";
import mapJson from "@/data/kerala-map.json";
import foodJson from "@/data/food.json";

export type Photo = {
  id: string;
  src: string;
  sizes: Record<string, string>;
  width: number;
  height: number;
  alt: string;
  focus?: string;
  author: string;
  licence: string;
  licenceUrl: string;
  page: string;
  title: string;
  source: string;
};

export type District = {
  slug: string;
  name: string;
  ml: string;
  region: "Malabar" | "Central" | "South";
  photo: string;
  line: string;
  mustSee: string[];
  hidden: { name: string; line: string };
  eat: string[];
  do: string[];
  months: string;
};

export type Journey = {
  slug: string;
  name: string;
  days: number;
  route: string;
  line: string;
  season: string;
  photo: string;
  landing?: boolean;
};

export type FoodGroup = "veg" | "meat" | "seafood" | "sweet" | "drink";

export type Dish = {
  slug: string;
  name: string;
  ml: string;
  group: FoodGroup;
  veg: boolean;
  photo: string;
  line: string;
  best: string;
  district: string | null;
};

export type MapShape = { name: string; d: string; lx: number; ly: number; r: number };

export const site = siteJson;
export const districts = districtsJson as District[];
export const photos = photosJson as Record<string, Photo>;
export const keralaMap = mapJson as { viewBox: number[]; source: string; districts: MapShape[] };
export const journeys = site.journeys as Journey[];
export const foodGroups = foodJson.groups as { id: FoodGroup; label: string }[];
export const dishes = foodJson.dishes as Dish[];

export function photo(slug: string): Photo {
  const p = photos[slug];
  if (!p) throw new Error(`Unknown photo: ${slug}`);
  return p;
}

export function district(slug: string): District | undefined {
  return districts.find((d) => d.slug === slug);
}

export const desks = site.desks;
export const primaryDesk = site.desks[0];
