import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shivangi ❤️ Will You Be My Valentine?",
  description: "A playful Valentine surprise made just for Shivangi 💖",
  keywords: ["Valentine's Day", "Proposal", "Love", "Romantic"],
  authors: [{ name: "Made with ❤️ just for Shivangi" }],
  openGraph: {
    title: "Shivangi ❤️ Will You Be My Valentine?",
    description: "A playful Valentine surprise made just for Shivangi 💖",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
