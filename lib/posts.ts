import { readdirSync } from "node:fs";
import path from "node:path";
import type { ComponentType } from "react";
import { externalPosts } from "@/lib/blog-data";

/**
 * What every post in content/blog exports as `metadata`:
 *
 *   export const metadata = {
 *     title: "…",
 *     date: "2026-11-22",
 *     description: "…",
 *     tags: ["…"],
 *   };
 *
 * Set `draft: true` to keep a post off the live site. Drafts still show up
 * under `npm run dev`, labelled, so you can read them in place while writing.
 */
export interface PostMeta {
  title: string;
  /** ISO date, `YYYY-MM-DD`. */
  date: string;
  description: string;
  tags: string[];
  draft?: boolean;
}

/** One row in a post list: written here, or published elsewhere. */
export type PostListing = PostMeta & {
  /** `/blog/<slug>` for posts on this site, the full URL for external ones. */
  href: string;
  external: boolean;
  /** Who published it, for external posts only. */
  publication?: string;
};

const POSTS_DIR = path.join(process.cwd(), "content/blog");

const showDrafts = process.env.NODE_ENV !== "production";

/** File names in content/blog, minus `.mdx`. The file name is the URL slug. */
const slugs = (): string[] =>
  readdirSync(POSTS_DIR)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.slice(0, -".mdx".length));

/**
 * Loads one post. `@types/mdx` only types the default export, so the shape of
 * the module, `metadata` included, is asserted here once.
 */
export const loadPost = async (slug: string) =>
  (await import(`@/content/blog/${slug}.mdx`)) as {
    default: ComponentType;
    metadata: PostMeta;
  };

/** Slugs that should exist as pages: every post, minus drafts in production. */
export const publishedSlugs = async (): Promise<string[]> => {
  const all = await Promise.all(
    slugs().map(async (slug) => ({ slug, ...(await loadPost(slug)).metadata })),
  );
  return all.filter((p) => showDrafts || !p.draft).map((p) => p.slug);
};

/** Every post, on this site and off it, newest first. */
export const getPosts = async (): Promise<PostListing[]> => {
  const local = await Promise.all(
    (await publishedSlugs()).map(async (slug) => ({
      ...(await loadPost(slug)).metadata,
      href: `/blog/${slug}`,
      external: false,
    })),
  );

  const external = externalPosts.map(({ url, ...post }) => ({
    ...post,
    href: url,
    external: true,
  }));

  return [...local, ...external].sort((a, b) => b.date.localeCompare(a.date));
};

/** "2026-11-22" → "November 2026". Parsed as UTC so no timezone shifts it. */
export const formatMonth = (date: string): string =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
