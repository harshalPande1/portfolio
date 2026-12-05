import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Mona Sans variable font (SIL OFL 1.1, see ./fonts/OFL.txt), self-hosted.
// It has a width axis (75–125%) as well as weight, which the headings use.
const monaSans = localFont({
  src: "./fonts/MonaSans-Variable.woff2",
  variable: "--font-mona",
  weight: "200 900",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "75% 125%" }],
});

export const metadata: Metadata = {
  title: "Harshal Pande | Full Stack Developer (MERN)",
  description:
    "Full Stack Developer in Pune building scalable web applications with React.js, Next.js, Node.js, Express.js and MongoDB. Backend owner on the VZBAL multi-tenant CRM.",
  authors: [{ name: "Harshal Pande" }],
  keywords: [
    "Harshal Pande",
    "Full Stack Developer",
    "MERN",
    "React.js",
    "Next.js",
    "Node.js",
    "MongoDB",
    "Pune",
  ],
  openGraph: {
    title: "Harshal Pande | Full Stack Developer (MERN)",
    description:
      "Full Stack Developer in Pune building scalable web applications with React.js, Next.js, Node.js, Express.js and MongoDB.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={monaSans.variable}>
      <body>{children}</body>
    </html>
  );
}
