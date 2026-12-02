import { Footer } from "@/components/layout/Footer";
import { PublicNav } from "@/components/layout/PublicNav";
import { PublicMotion } from "@/components/public/PublicMotion";

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAFA] text-[#1A1A1A]">
      <PublicNav />
      <PublicMotion />
      <main className="mobile-safe-bottom flex-1 md:pb-0">{children}</main>
      <Footer />
    </div>
  );
}
