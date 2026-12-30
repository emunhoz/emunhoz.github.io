import { getCollection, type CollectionEntry } from "astro:content";

export type WorkEntry = CollectionEntry<"work">;

// Drafts render in `astro dev` for review but never reach the production build.
// Newest publication date first; higher `order` breaks same-day ties.
export async function getPublishedWork(): Promise<WorkEntry[]> {
  const entries = await getCollection("work", ({ data }) => import.meta.env.DEV || !data.draft);
  return entries.toSorted(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf() || b.data.order - a.data.order,
  );
}
