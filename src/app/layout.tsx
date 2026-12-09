import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import Opening from "@/components/Opening";
import "./globals.css";

/* Runs before first paint: play the opening only on the first visit this session,
   and never for reduced-motion users. Sets html.intro, which the CSS reads. */
const INTRO_SCRIPT = `try{if(!sessionStorage.getItem('cw-intro')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('intro');sessionStorage.setItem('cw-intro','1')}}catch(e){}`;

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Catapult Weddings — Every Step. A Story.",
  description:
    "Bespoke luxury and destination weddings, imagined and impeccably orchestrated by Catapult Weddings.",
};

export const viewport: Viewport = {
  themeColor: "#262820",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${manrope.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
      </head>
      <body>
        <Opening />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
