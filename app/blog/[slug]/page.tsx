import type { Metadata } from "next";
import Link from "next/link";
import { formatMonth, loadPost, publishedSlugs } from "@/lib/posts";
import { shareImage } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

/** Every post is prerendered at build time. */
export async function generateStaticParams() {
  return (await publishedSlugs()).map((slug) => ({ slug }));
}

/** Anything not returned above is a 404, drafts on the live site included. */
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { metadata: post } = await loadPost(slug);
  return {
    title: `${post.title} · akshat patil`,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
      url: `/blog/${slug}`,
      // Listed again on purpose: this openGraph replaces the layout's.
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [shareImage.url],
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const { default: Post, metadata: post } = await loadPost(slug);

  return (
    <article>
      <h1 className="essay-title">{post.title}</h1>
      <p className="essay-date">
        <time dateTime={post.date}>{formatMonth(post.date)}</time>
        {post.draft && <span className="draft"> (draft)</span>}
      </p>

      <div className="essay-body">
        <Post />
      </div>

      <p className="essay-foot">
        <Link href="/blog">More writing</Link>
      </p>
    </article>
  );
}
