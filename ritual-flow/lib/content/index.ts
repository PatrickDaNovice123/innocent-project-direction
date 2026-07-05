import { cannabisGuides, pairings, products, quizzes, ritualCategories, rituals, yogaGuides } from "@/content/data";
import type { RitualCategory } from "@/lib/types/ritual";

export function getCategory(slug: string) {
  return ritualCategories.find((category) => category.slug === slug);
}

export function getRitualsByCategory(category: RitualCategory | string) {
  return rituals.filter((ritual) => ritual.category === category);
}

export function getRitual(id: string) {
  return rituals.find((ritual) => ritual.id === id);
}

export function getPairing(slug: string) {
  return pairings.find((pairing) => pairing.slug === slug);
}

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getQuiz(slug: string) {
  return quizzes.find((quiz) => quiz.slug === slug);
}

export function getCannabisGuides(category?: string) {
  return category ? cannabisGuides.filter((guide) => guide.category === category) : cannabisGuides;
}

export function getYogaGuides(category?: string) {
  return category ? yogaGuides.filter((guide) => guide.category === category) : yogaGuides;
}
