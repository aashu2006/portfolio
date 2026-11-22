/**
 * The site's public address. Share cards and search engines are told this
 * one, so it must be the custom domain, not the vercel.app fallback. The bare
 * akshatpatil.me redirects here.
 */
export const SITE_URL = "https://www.akshatpatil.me";

/**
 * The picture on every share card. A page that sets its own `openGraph`
 * replaces the root layout's rather than merging with it, so every such page
 * has to list this again or its card goes out with no image.
 *
 * width and height must match the file on disk: platforms lay the card out
 * from them, so a wrong ratio distorts it. Re-measure if the file changes.
 */
export const shareImage = {
  url: "/share.jpg",
  width: 736,
  height: 555,
  alt: "Akshat Patil",
};
