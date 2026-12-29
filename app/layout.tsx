import type { Viewport, Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://domtiapkov.com"),
  title: "Dominykas Tiapkov | Portfolio",
  description: "Computer Science student at Lakehead University building backend and embedded projects.",
  openGraph: {
    title: "Dominykas Tiapkov | Portfolio",
    description: "Explore my software development, backend, and embedded systems projects.",
    url: "/",
    siteName: "Dominykas Tiapkov",
    type: "website",
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover"
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="mytheme"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}