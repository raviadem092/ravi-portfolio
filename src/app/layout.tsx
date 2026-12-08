import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `${site.name} — ${site.role}`,
  description:
    "Portfolio of A. Ravi Kumar Yadav, a Full Stack Developer building web applications and working across cloud infrastructure and delivery.",
  applicationName: `${site.name} Portfolio`,
  openGraph: {
    title: `${site.name} — ${site.role}`,
    description:
      "Full Stack Developer focused on thoughtful web experiences, reliable application workflows and cloud delivery.",
    type: "website",
    siteName: `${site.name} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.role}`,
    description: "Full Stack Developer portfolio.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#070710",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Script id="theme-init" strategy="beforeInteractive">
          {`try{var savedTheme=localStorage.getItem("portfolio-theme");document.documentElement.dataset.theme=(savedTheme==="light"||savedTheme==="dark")?savedTheme:(matchMedia("(prefers-color-scheme: light)").matches?"light":"dark")}catch{document.documentElement.dataset.theme="dark"}`}
        </Script>
        {children}
      </body>
    </html>
  );
}
