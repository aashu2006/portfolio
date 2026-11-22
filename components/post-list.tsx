import Link from "next/link";
import { formatMonth, type PostListing } from "@/lib/posts";

/**
 * The list of posts, shared by the home page's Writing section and /blog.
 * Same shape as the Work entries: linked title, a meta line, the summary,
 * then tags. Posts on this site stay in the tab; external ones open a new one
 * and say where they were published.
 */
export const PostList = ({ posts }: { posts: PostListing[] }) => (
  <>
    {posts.map((post) => (
      <div key={post.href}>
        <h3>
          {post.external ? (
            <a href={post.href} target="_blank" rel="noopener noreferrer">
              {post.title}
            </a>
          ) : (
            <Link href={post.href}>{post.title}</Link>
          )}
        </h3>
        <p className="meta">
          {post.publication ?? "On this site"} &middot; {formatMonth(post.date)}
          {post.draft && <span className="draft"> &middot; Draft</span>}
        </p>
        <p>{post.description}</p>
        <div className="chips">
          {post.tags.map((tag) => (
            <span className="a" key={tag}>
              {tag}
            </span>
          ))}
        </div>
      </div>
    ))}
  </>
);
