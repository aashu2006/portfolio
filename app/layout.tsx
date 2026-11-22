import type { Metadata } from "next";
import { Instrument_Serif } from "next/font/google";
import { SITE_URL, shareImage } from "@/lib/site";
import "./globals.css";

/**
 * Headings only. Body text is Verdana, which the device already has, so this
 * is the one font the site downloads. Ships one weight because that is all
 * the family has.
 */
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-instrument",
  display: "swap",
});

/**
 * Resolves the theme before first paint. The stylesheet already honours
 * prefers-color-scheme on its own, so this only matters for a visitor who
 * picked a theme that disagrees with their OS: without it they get one frame
 * of the wrong palette. Kept inline and tiny for that reason.
 */
const themeScript = `try{var d=document.documentElement,t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";d.dataset.theme=t}catch(e){}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "akshat patil",
  description:
    "20, CS undergrad in Bengaluru, currently learning LLMs to become an AI engineer. Full Stack Developer Intern at StayIn, p5.js Developer in Residence, Processing Foundation Software Grantee '26.",
  openGraph: {
    title: "akshat patil",
    description:
      "20, CS undergrad in Bengaluru, currently learning LLMs to become an AI engineer. Full Stack Developer Intern at StayIn, p5.js Developer in Residence, Processing Foundation Software Grantee '26.",
    url: SITE_URL,
    siteName: "akshat patil",
    images: [shareImage],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "akshat patil",
    description:
      "20, CS undergrad in Bengaluru, currently learning LLMs to become an AI engineer. Full Stack Developer Intern at StayIn, p5.js Developer in Residence, Processing Foundation Software Grantee '26.",
    images: [shareImage.url],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // The theme script writes data-theme onto this element before React
    // hydrates, which is a deliberate server/client difference.
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={instrumentSerif.variable}>
        {children}
      </body>
    </html>
  );
}
