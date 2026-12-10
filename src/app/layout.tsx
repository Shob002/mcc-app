
import "../styles/globals.css";

import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter } from "next/font/google";

import Navbar from "./_components/Navbar";
import Footer from "./_components/Footer";
import { TRPCReactProvider } from "../trpc/react";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Master Crop Care | Smart Agricultural Solutions",
  description:
    "Master Crop Care provides innovative agricultural solutions for healthier crops and sustainable farming.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} min-h-screen font-sans antialiased`}>
        <TRPCReactProvider>
          <div className="flex min-h-screen w-full flex-col">
            <Navbar />
            <main className="w-full flex-1">{children}</main>
            <Footer />
          </div>
        </TRPCReactProvider>
      </body>
    </html>
  );
}
