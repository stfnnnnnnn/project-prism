import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";

// Using Nunito for a softer, more approachable look suited for kids
const nunito = Nunito({ subsets: ["latin"] });

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Prism | Reflecting Beyond Stereotypes",
  description: "An interactive scenario game addressing everyday microaggressions.",
  openGraph: {
    title: "Prism | Reflecting Beyond Stereotypes",
    description: "An interactive scenario game addressing everyday microaggressions.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prism | Reflecting Beyond Stereotypes",
    description: "An interactive scenario game addressing everyday microaggressions.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={nunito.className}>{children}</body>
    </html>
  );
}