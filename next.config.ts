import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  /**
   * The site collapsed from four routes into one page. Anything still pointing
   * at the old sections lands on the equivalent content at the root instead of
   * a 404. `/blog` is no longer in this list: it is a real page again.
   */
  async redirects() {
    return [
      { source: "/projects", destination: "/", permanent: true },
      { source: "/work", destination: "/", permanent: true },
    ];
  },
};

/**
 * Compiles the posts in content/blog. They are imported by app/blog/[slug],
 * not routed by file name, so `pageExtensions` stays at its default and no
 * stray .mdx file can turn into a page by accident.
 */
const withMDX = createMDX({});

export default withMDX(nextConfig);
