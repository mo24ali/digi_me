import cafesJson from "@/data/cafes.json";

export type MenuItem = { name: string; description: string; price: number; badge?: string; image: string; ingredients: string[] };
export type Cafe = {
  slug: string;
  name: string;
  tagline: string;
  logo: string;
  accentColor: string;
  wifi: { network: string; password: string };
  googleReviewUrl: string;
  instagramUrl: string;
  whatsappNumber: string;
  categories: { name: string; items: MenuItem[] }[];
};

export const cafes = cafesJson as Cafe[];
export function getCafe(slug: string) {
  return cafes.find((cafe) => cafe.slug === slug);
}
