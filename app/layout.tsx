import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Human Exchange",
  description:
    "A small, curated group. We move, we think, we talk. Applications are reviewed personally.",
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-black text-zinc-100 antialiased">
        {children}
      </body>
    </html>
  );
}
