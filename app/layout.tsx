
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "My Love ❤️",
    template: "%s | My Love",
  },
  description:
    "A beautiful interactive 3D greeting card made with love.",
  keywords: [
    "Love Card",
    "3D Heart",
    "Christmas Card",
    "Interactive Greeting Card",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
