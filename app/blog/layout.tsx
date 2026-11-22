import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";

/**
 * Chrome for /blog and every post: the plain essay look lives under
 * `.essay` in globals.css. The home page's section nav only makes sense on
 * the home page, so this has a single way back instead.
 */
export default function BlogLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <ThemeToggle />
      <div className="essay">
        <nav className="essay-nav" aria-label="Site">
          <Link href="/">akshat patil</Link>
        </nav>
        {children}
      </div>
    </>
  );
}
