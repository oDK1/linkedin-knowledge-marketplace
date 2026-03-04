import type { Metadata } from "next";
import "./globals.css";
import NavBar from "@/components/NavBar";
import MobileBottomNav from "@/components/MobileBottomNav";

export const metadata: Metadata = {
  title: "LinkedIn Knowledge Marketplace",
  description: "Earn from your expertise. Help build better AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased pb-14 md:pb-0">
        <NavBar />
        {children}
        <MobileBottomNav />
      </body>
    </html>
  );
}
