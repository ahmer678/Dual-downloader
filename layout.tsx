import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DualDownloader — Video Tools",
  description: "A simple, clean interface for working with videos you own or are authorized to download.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}