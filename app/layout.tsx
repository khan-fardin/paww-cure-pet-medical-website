import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "pawwcure | Online Veterinary Consultations",
  description:
    "Find verified veterinarians for online cat and dog consultations, then keep prescriptions and pet health records connected in one account.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} h-full antialiased`}>
      <body className="min-h-full bg-[#FAFAFA] font-sans text-[#1A1A1A]">
        {children}
      </body>
    </html>
  );
}
