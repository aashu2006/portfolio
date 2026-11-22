/**
 * Posts published somewhere else. They sit in the same list as the posts
 * written on this site (content/blog/*.mdx) and link out to their publisher.
 */
export interface ExternalPost {
  title: string;
  /** ISO date, `YYYY-MM-DD`. Only used to sort and to print the month. */
  date: string;
  publication: string;
  description: string;
  tags: string[];
  url: string;
}

export const externalPosts: ExternalPost[] = [
  {
    title: "Drawing a Forest in One Line: A Preview of Instancing in p5.strands",
    // Published August 2026; the day is a placeholder so it sorts correctly.
    date: "2026-08-01",
    publication: "Processing Foundation",
    description:
      "How the new instancing API turns hundreds of draw calls into instances(500).sphere(20), and what the GPU is doing underneath.",
    tags: ["p5.js", "WebGPU", "Instancing"],
    url: "https://medium.com/processing-foundation/drawing-a-forest-in-one-line-a-preview-of-instancing-in-p5-strands-a2e93f9c9e04",
  },
];
