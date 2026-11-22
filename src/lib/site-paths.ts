import { getCollection } from "astro:content";
import { getPublishedWork } from "./work";

const STATIC_PATHS = ["/", "/work/", "/blog/", "/lab/", "/system/", "/changelog/"];

export async function getSitePaths(): Promise<string[]> {
  const [posts, work] = await Promise.all([getCollection("posts"), getPublishedWork()]);
  return [
    ...STATIC_PATHS,
    ...work.map((entry) => `/work/${entry.id}/`),
    ...posts.map((post) => `/blog/${post.id}/`),
  ];
}
