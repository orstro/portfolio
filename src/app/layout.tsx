import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { basePath } from "@/lib/basePath";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "nullsec8",
  description:
    "CS student from Kosovo focused on systems programming, cybersecurity, and CTF competitions.",
  openGraph: {
    title: "nullsec8",
    description: "CS student from Kosovo focused on systems programming, cybersecurity, and CTF competitions.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0B0B0B",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <head>
        <link rel="icon" href={`${basePath}/favicon.svg`} type="image/svg+xml" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      </head>
      <body className="min-h-full bg-bg text-text-primary font-light">
        {children}
      </body>
    </html>
  );
}
