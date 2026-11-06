import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { siteUrl } from "@/lib/site-url";
import "./dream.css";
import "./portal.css";
import "./studio.css";
import "./refinements.css";
import ScrollMotion from "@/components/ui/scroll-motion";
import ExperienceProvider from "@/components/ui/experience-provider";
const manrope = localFont({ src: "../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2", variable: "--font-manrope", display: "swap" });
const description = "Find scholarships, jobs, fellowships and opportunities with Dream Alive Network. Connecting young people across Africa with a world of possibility.";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl), title: { default: "Dream Alive Network | A world of opportunity", template: "%s | Dream Alive Network" }, description,
  openGraph: { type: "website", siteName: "Dream Alive Network", title: "Dream Alive Network | A world of opportunity", description, images: ["/opengraph-image"] },
  twitter: { card: "summary_large_image", title: "Dream Alive Network", description, images: ["/opengraph-image"] },
  icons: { icon: "/image.png", apple: "/image.png" }, manifest: "/manifest.webmanifest",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#001f54" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={manrope.variable} suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:`try{const p=JSON.parse(localStorage.getItem("dream-alive-experience")||"{}");const h=document.documentElement;const t=p.theme==="system"?(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"):p.theme==="dark"?"dark":"light";h.dataset.portalTheme=t;h.style.colorScheme=t;h.dataset.largeText=String(p.largeText===true);h.dataset.highContrast=String(p.contrast===true);h.dataset.reducedMotion=String(p.reducedMotion===true)}catch{}`}}/></head><body><a className="da-skip" href="#main-content">Skip to content</a><ExperienceProvider>{children}<ScrollMotion/></ExperienceProvider></body></html>;
}
