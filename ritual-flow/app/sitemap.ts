import type { MetadataRoute } from "next";
import { pairings, products, ritualCategories, rituals } from "@/content/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://ritual-flow.example";
  const staticRoutes = ["", "/about", "/discover", "/discover/cannabis-quiz", "/discover/yoga-quiz", "/discover/personalized-ritual", "/library", "/cannabis", "/cannabis/terpenes", "/cannabis/cannabinoids", "/cannabis/consumption-methods", "/cannabis/dosage", "/yoga", "/yoga/beginner", "/yoga/intermediate", "/yoga/advanced", "/yoga/mobility", "/yoga/breathwork", "/yoga/meditation", "/pairings", "/membership", "/community", "/shop"];
  return [
    ...staticRoutes.map((route) => ({ url: `${base}${route}` })),
    ...ritualCategories.map((category) => ({ url: `${base}/library/${category.slug}` })),
    ...rituals.map((ritual) => ({ url: `${base}/library/${ritual.category}/${ritual.id}` })),
    ...pairings.map((pairing) => ({ url: `${base}/pairings/${pairing.slug}` })),
    ...products.map((product) => ({ url: `${base}/shop/${product.slug}` })),
  ];
}
