import type { MDXComponents } from "mdx/types";

/**
 * Required by @next/mdx in the App Router. Maps the HTML a post's markdown
 * turns into onto the site's own behaviour.
 *
 * Links: anything leaving the site opens in a new tab, like every other
 * external link on the site. Links to `/…` or `#…` stay in the tab.
 */
const components: MDXComponents = {
  a: ({ href = "", children, ...props }) => {
    const external = /^https?:\/\//.test(href);
    return (
      <a
        href={href}
        {...(external && { target: "_blank", rel: "noopener noreferrer" })}
        {...props}
      >
        {children}
      </a>
    );
  },
};

export function useMDXComponents(): MDXComponents {
  return components;
}
