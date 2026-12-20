
import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "LUMORA — The Living Planet",
    template: "%s | LUMORA",
  },
  description:
    "Discover LUMORA, a magical living world. Find five lost crystals, awaken its nature, and restore its ancient magic.",
  applicationName: "LUMORA",
  keywords: [
    "LUMORA",
    "interactive fantasy world",
    "crystal adventure",
    "magical planet",
    "interactive game",
  ],
  openGraph: {
    title: "LUMORA — The Living Planet",
    description:
      "Find the lost crystals. Awaken the magic. Restore the living planet.",
    siteName: "LUMORA",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#071310",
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
