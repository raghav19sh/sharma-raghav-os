import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Raghav Sharma — Cybersecurity, Research & Engineering",
  description: "Independent cybersecurity practice exploring application security, digital forensics, security research and engineering.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><head>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
    <link rel="preconnect" href="https://fonts.googleapis.com/css2" />
    <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6683707263772741" crossOrigin="anonymous" />
  </head><body><a className="site-skip-link" href="#main-content">Skip to main content</a>{children}</body></html>;
}
