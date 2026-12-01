import type { Metadata } from "next";
import SiteChrome from "@/components/common/site-chrome";
import "./globals.css";
export const metadata: Metadata = { title: "Barakode Technologies", description: "Barakode Technologies" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className="flex min-h-screen flex-col bg-[#0b0b0b] text-[#f8f7f3] antialiased"><SiteChrome>{children}</SiteChrome></body></html>;
}
