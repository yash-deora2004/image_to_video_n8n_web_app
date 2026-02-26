import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Image to Video",
  description: "Convert your images into AI-generated videos",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 antialiased">{children}</body>
    </html>
  );
}
