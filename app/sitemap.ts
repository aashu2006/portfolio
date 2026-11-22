import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/posts";
import { SITE_URL } from "@/lib/site";

/**
 * /sitemap.xml: the home page, /blog, and every post written on this site.
 * Built at deploy time from the same list /blog shows, so a new post is in it
 * as soon as it is published. Drafts never are, and external posts are left
 * to their own sites.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = (await getPosts()).filter((post) => !post.external);
  const newest = posts[0]?.date;

  return [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    {
      url: `${SITE_URL}/blog`,
      ...(newest && { lastModified: newest }),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...posts.map((post) => ({
      url: `${SITE_URL}${post.href}`,
      lastModified: post.date,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
