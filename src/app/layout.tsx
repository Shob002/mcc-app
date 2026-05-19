import "../styles/globals.css";

import Image from "next/image";
import Link from "next/link";
import { Inter } from "next/font/google";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { TRPCReactProvider } from "~/trpc/react";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const metadata: Metadata = {
  title: "Master Crop Care LLP",
  description:
    "Supreme Crop Care Solutions; Powered by Innovation. Premium agri inputs, pheromone lures, traps and sustainable crop care solutions.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-[#f5eddd] font-sans text-[#20140b] antialiased">
        <TRPCReactProvider>
          <div className="flex min-h-screen flex-col">
            <header className="sticky top-0 z-50 border-b border-[#6b3f1d]/10 bg-[#f5eddd]/80 backdrop-blur-2xl">
              <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
                <Link href="/" className="group flex items-center gap-4">
                  <div className="relative h-16 w-16 overflow-hidden rounded-3xl border border-[#6b3f1d]/10 bg-white p-2 shadow-xl shadow-[#6b3f1d]/10 transition group-hover:scale-105">
                    <Image
                      src="/logo.png"
                      alt="Master Crop Care logo"
                      fill
                      className="object-contain p-2"
                      priority
                    />
                  </div>

                  <div>
                    <p className="text-[11px] font-black uppercase tracking-[0.35em] text-[#2f6b2f]">
                      Master Crop Care
                    </p>
                    <p className="mt-1 text-sm font-black text-[#6b3f1d]">
                      Rooted in Soil. Growing with Science.
                    </p>
                  </div>
                </Link>

                <nav className="hidden items-center gap-1 rounded-full border border-[#6b3f1d]/10 bg-white/70 p-1 shadow-lg shadow-[#6b3f1d]/5 lg:flex">
                  {navLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="rounded-full px-5 py-3 text-sm font-black text-[#332013] transition hover:bg-[#102015] hover:text-white"
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>

                <div className="flex items-center gap-3">
                  <Link
                    href="/products"
                    className="hidden rounded-full border border-[#102015]/15 bg-white/70 px-6 py-3 text-sm font-black text-[#102015] shadow-sm transition hover:bg-white md:inline-flex"
                  >
                    Products
                  </Link>

                  <Link
                    href="/contact"
                    className="rounded-full bg-[#102015] px-6 py-3 text-sm font-black text-white shadow-xl shadow-green-950/15 transition hover:-translate-y-0.5 hover:bg-[#6b3f1d]"
                  >
                    Enquire Now
                  </Link>
                </div>
              </div>
            </header>

            <main className="flex-1">{children}</main>

            <footer className="relative overflow-hidden bg-[#120b06] px-6 py-16 text-[#f5eddd]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_0%,#2f6b2f55,transparent_34%),radial-gradient(circle_at_100%_100%,#8a552988,transparent_38%)]" />

              <div className="relative mx-auto max-w-7xl">
                <div className="grid gap-12 lg:grid-cols-[1.4fr_0.8fr_1fr]">
                  <div>
                    <div className="relative h-24 w-24 overflow-hidden rounded-[2rem] border border-white/10 bg-white/10 p-3 shadow-2xl">
                      <Image
                        src="/logo.png"
                        alt="Master Crop Care logo"
                        fill
                        className="object-contain p-4"
                      />
                    </div>

                    <h2 className="mt-7 max-w-xl text-4xl font-black leading-tight">
                      Supreme Crop Care Solutions; Powered by Innovation.
                    </h2>

                    <p className="mt-5 max-w-xl text-sm leading-7 text-[#d8c09a]">
                      Master Crop Care LLP delivers premium agri inputs,
                      pheromone lures, trap systems and sustainable crop-care
                      solutions for practical field performance.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-sm font-black uppercase tracking-[0.28em] text-[#f3d9a5]">
                      Navigation
                    </h3>

                    <div className="mt-6 grid gap-3">
                      {navLinks.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="text-sm font-bold text-[#d8c09a] transition hover:text-white"
                        >
                          {item.label}
                        </Link>
                      ))}

                      <Link
                        href="/admin/login"
                        className="text-sm font-bold text-[#d8c09a] transition hover:text-white"
                      >
                        Admin Login
                      </Link>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-black uppercase tracking-[0.28em] text-[#f3d9a5]">
                      Contact
                    </h3>

                    <div className="mt-6 space-y-3 text-sm font-bold text-[#d8c09a]">
                      <p>+91 8147341645</p>
                      <p>+91 9310908084</p>
                      <p>info@themasterbag.com</p>
                      <p>Tumkur, Karnataka, India</p>
                    </div>

                    <Link
                      href="/contact"
                      className="mt-7 inline-flex rounded-full bg-[#f5eddd] px-6 py-3 text-sm font-black text-[#20140b] transition hover:bg-[#f3d9a5]"
                    >
                      Contact MCC
                    </Link>
                  </div>
                </div>

                <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs font-bold text-[#d8c09a]">
                  <p>
                    © {new Date().getFullYear()} Master Crop Care LLP. All
                    rights reserved.
                  </p>

                  <p>Brown for soil. Green for growth.</p>
                </div>
              </div>
            </footer>
          </div>
        </TRPCReactProvider>
      </body>
    </html>
  );
}