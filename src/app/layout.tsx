import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Quran Memorization Tracker",
  description: "Track your Quran memorization progress",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}