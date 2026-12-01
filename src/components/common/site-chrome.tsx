"use client";
import { usePathname } from "next/navigation";
import Navbar from "@/components/common/navbar";
import Footer from "@/components/common/footer";
export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const isDashboard = usePathname().startsWith("/dashboards");
  return <>{!isDashboard && <Navbar />}<div className="flex-1">{children}</div>{!isDashboard && <Footer />}</>;
}
