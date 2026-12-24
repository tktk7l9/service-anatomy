import { groupByAiTraining, type AiTrainingGroup } from "./ai-training";
import { groupByCancellation, type CancellationGroup } from "./cancellation";
import { listIncidents, type ArticleIncident } from "./incidents";
import { loadArticles, type Article, type ArticleFile } from "./load";
import { loadOgCards, type OgCard } from "./og-cards";
import { groupByPricing, listAppMarkups, type AppMarkup, type PricingGroup } from "./pricing";
import {
  collectCategories,
  collectTags,
  filterByCategory,
  filterByTag,
  findBySlug,
  relatedArticles,
} from "./query";
import { collectTech, filterByTech, type TechIndexEntry } from "./tech";
import { CATEGORY_IDS, type CategoryId } from "./taxonomy";
import { listUpcoming, type ArticleChange } from "./upcoming";

// Read all articles once at module load (server only).
export const ALL_ARTICLES: Article[] = loadArticles();
const OG_CARDS = loadOgCards();

export function articleBySlug(slug: string): Article | undefined {
  return findBySlug(ALL_ARTICLES, slug);
}

export function articlesByCategory(category: CategoryId): Article[] {
  return filterByCategory(ALL_ARTICLES, category);
}

export function articlesByTag(tag: string): Article[] {
  return filterByTag(ALL_ARTICLES, tag);
}

export function allTags(): string[] {
  return collectTags(ALL_ARTICLES);
}

export function usedCategories(): CategoryId[] {
  return collectCategories(ALL_ARTICLES, CATEGORY_IDS);
}

export function allTech(): TechIndexEntry[] {
  return collectTech(ALL_ARTICLES);
}

export function articlesByTech(slug: string): Article[] {
  return filterByTech(ALL_ARTICLES, slug);
}

export function aiTrainingGroups(): AiTrainingGroup[] {
  return groupByAiTraining(ALL_ARTICLES);
}

export function cancellationGroups(): CancellationGroup[] {
  return groupByCancellation(ALL_ARTICLES);
}

export function pricingGroups(): PricingGroup[] {
  return groupByPricing(ALL_ARTICLES);
}

/** The plans that cost more when bought inside the phone app, largest yearly difference first. */
export function appMarkups(): AppMarkup[] {
  return listAppMarkups(ALL_ARTICLES);
}

/** Every leak or break-in stated in the articles, newest first. */
export function allIncidents(): ArticleIncident[] {
  return listIncidents(ALL_ARTICLES);
}

/** Every announced change still ahead on `today` ("YYYY-MM-DD"), soonest first. */
export function allUpcoming(today: string): ArticleChange[] {
  return listUpcoming(ALL_ARTICLES, today);
}

export function ogCardFor(slug: string): OgCard | undefined {
  return OG_CARDS[slug];
}

export function relatedTo(article: Article, limit?: number): Article[] {
  return relatedArticles(ALL_ARTICLES, article, limit);
}

export type { Article, ArticleFile };
