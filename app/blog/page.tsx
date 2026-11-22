import type { Metadata } from "next";
import Link from "next/link";
import { getPosts } from "@/lib/posts";
import { shareImage } from "@/lib/site";

const description =
  "Everything Akshat Patil has written, on this site and elsewhere.";

export const metadata: Metadata = {
  title: "writing · akshat patil",
  description,
  // Its own card, or it would borrow the home page's title and URL. Lists
  // the image again because this replaces the layout's openGraph.
  openGraph: {
    title: "writing · akshat patil",
    description,
    url: "/blog",
    siteName: "akshat patil",
    type: "website",
    images: [shareImage],
  },
};

/**
 * Titles only, newest first. No summaries or tags: the title is the pitch.
 * Posts published elsewhere say where, and open in a new tab.
 */
export default async function BlogIndex() {
  const posts = await getPosts();

  return (
    <>
      <h1 className="essay-index-title">Writing</h1>
      <ul className="essay-list">
        {posts.map((post) => (
          <li key={post.href}>
            {post.external ? (
              <>
                <a href={post.href} target="_blank" rel="noopener noreferrer">
                  {post.title}
                </a>{" "}
                <span className="elsewhere">({post.publication})</span>
              </>
            ) : (
              <Link href={post.href}>{post.title}</Link>
            )}
            {post.draft && <span className="draft"> (draft)</span>}
          </li>
        ))}
      </ul>
    </>
  );
}
