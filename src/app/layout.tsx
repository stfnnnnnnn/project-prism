import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";

// Using Nunito for a softer, more approachable look suited for kids
const nunito = Nunito({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Prism | Reflecting Beyond Stereotypes",
  description: "An interactive scenario game addressing everyday microaggressions.",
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