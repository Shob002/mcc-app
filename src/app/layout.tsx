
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
  metadataBase: new URL("https://themasterbag.com"),
  title: {
    default: "Master Crop Care LLP | Advanced Agricultural Solutions",
    template: "%s | Master Crop Care LLP",
  },
  description:
    "Discover innovative agricultural inputs, pheromone lures, smart trap systems and sustainable crop-care solutions from Master Crop Care LLP.",
  applicationName: "Master Crop Care LLP",
  openGraph: {
    title: "Master Crop Care LLP | Growing Better",
    description:
      "Science-driven crop-care solutions for modern agriculture.",
    siteName: "Master Crop Care LLP",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

function BrandLogo({ footer = false }: { footer?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="Master Crop Care LLP home"
      className="group flex shrink-0 items-center gap-3"
    >
      <div
        className={`relative overflow-hidden rounded-2xl border ${
          footer
            ? "h-14 w-14 border-white/10 bg-white"
            : "h-12 w-12 border-[#dce8d8] bg-white shadow-sm"
        }`}
      >
        <Image
          src="/logo.png"
          alt="Master Crop Care logo"
          fill
          priority={!footer}
          sizes="56px"
          className="object-contain p-1.5 transition duration-500 group-hover:scale-110"
        />
      </div>

      <div className="leading-tight">
        <p
          className={`text-sm font-black tracking-[0.12em] ${
            footer ? "text-white" : "text-[#173c29]"
          }`}
        >
          MASTER CROP CARE
        </p>
        <p
          className={`mt-1 text-[9px] font-bold tracking-[0.18em] ${
            footer ? "text-[#b6d957]" : "text-[#64816a]"
          }`}
        >
          SCIENCE. NATURE. GROWTH.
        </p>
      </div>
    </Link>
  );
}

function DesktopNavigation() {
  return (
    <nav
      aria-label="Main navigation"
      className="hidden items-center gap-1 lg:flex"
    >
      {navLinks.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="rounded-full px-4 py-2.5 text-[13px] font-semibold text-[#344b3a] transition duration-200 hover:bg-[#eaf1e5] hover:text-[#245d32] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#75a844]"
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}

function MobileNavigation() {
  return (
    <details className="relative lg:hidden">
      <summary
        aria-label="Toggle navigation menu"
        className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-xl border border-[#dce8d8] bg-white text-[#173c29] transition hover:bg-[#eaf1e5] [&::-webkit-details-marker]:hidden"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="h-5 w-5"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            d="M4 7h16M4 12h16M4 17h16"
          />
        </svg>
      </summary>

      <div className="absolute right-0 top-14 z-50 w-64 rounded-2xl border border-[#dce8d8] bg-[#fbfcf7] p-3 shadow-2xl shadow-[#173c29]/15">
        <nav aria-label="Mobile navigation" className="grid gap-1">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-xl px-4 py-3 text-sm font-semibold text-[#244b32] transition hover:bg-[#eaf1e5]"
            >
              {item.label}
            </Link>
          ))}

          <div className="my-2 border-t border-[#dce8d8]" />

          <Link
            href="/contact"
            className="rounded-xl bg-[#173c29] px-4 py-3 text-center text-sm font-bold text-white transition hover:bg-[#397a45]"
          >
            Enquire Now
          </Link>
        </nav>
      </div>
    </details>
  );
}

function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#dce8d8]/80 bg-[#f8f9f2]/90 shadow-sm shadow-[#173c29]/5 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <BrandLogo />

        <DesktopNavigation />

        <div className="flex items-center gap-2">
          <Link
            href="/products"
            className="hidden rounded-full border border-[#b9cbb6] px-5 py-2.5 text-xs font-bold text-[#244b32] transition hover:border-[#397a45] hover:bg-[#eaf1e5] md:inline-flex"
          >
            Explore Products
          </Link>

          <Link
            href="/contact"
            className="hidden items-center gap-2 rounded-full bg-[#173c29] px-5 py-3 text-xs font-bold text-white shadow-lg shadow-[#173c29]/15 transition hover:-translate-y-0.5 hover:bg-[#397a45] sm:inline-flex"
          >
            Enquire Now
            <span aria-hidden="true">↗</span>
          </Link>

          <MobileNavigation />
        </div>
      </div>

      <div className="h-0.5 bg-linear-to-r from-[#173c29] via-[#76a847] to-[#b6d957]" />
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-[#10291d] text-[#f5f5e9]">
      <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-[#76a847]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-[#b6d957]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 pb-8 pt-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_0.7fr_1fr]">
          <div>
            <BrandLogo footer />

            <h2 className="mt-8 max-w-lg text-3xl font-black leading-tight tracking-tight sm:text-4xl">
              Growing Better.
              <span className="block text-[#b6d957]">
                Protecting Smarter.
              </span>
            </h2>

            <p className="mt-5 max-w-md text-sm leading-7 text-[#bdcdbd]">
              Master Crop Care LLP delivers agricultural inputs,
              pheromone lures, trap systems and innovative
              crop-care solutions for practical field applications
              and sustainable agriculture.
            </p>

            <Link
              href="/products"
              className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#b6d957]/50 px-5 py-3 text-xs font-bold text-[#d4e9a5] transition hover:bg-[#b6d957] hover:text-[#10291d]"
            >
              Discover Our Solutions
              <span aria-hidden="true">↗</span>
            </Link>
          </div>

          <div>
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-[#b6d957]">
              Explore
            </h3>

            <nav aria-label="Footer navigation" className="mt-7 grid gap-4">
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="w-fit text-sm font-medium text-[#bdcdbd] transition hover:translate-x-1 hover:text-white"
                >
                  {item.label}
                </Link>
              ))}

              <Link
                href="/admin/login"
                className="w-fit text-sm font-medium text-[#bdcdbd] transition hover:text-white"
              >
                Admin Login
              </Link>
            </nav>
          </div>

          <div>
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-[#b6d957]">
              Get In Touch
            </h3>

            <div className="mt-7 space-y-5 text-sm text-[#bdcdbd]">
              <div>
                <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-[#78977d]">
                  Phone
                </p>
                <a
                  href="tel:+918147341645"
                  className="font-semibold transition hover:text-white"
                >
                  +91 8147341645
                </a>
                <br />
                <a
                  href="tel:+919310908084"
                  className="font-semibold transition hover:text-white"
                >
                  +91 9310908084
                </a>
              </div>

              <div>
                <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-[#78977d]">
                  Email
                </p>
                <a
                  href="mailto:info@themasterbag.com"
                  className="font-semibold transition hover:text-white"
                >
                  info@themasterbag.com
                </a>
              </div>

              <div>
                <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-[#78977d]">
                  Location
                </p>
                <p className="font-semibold">
                  Tumkur, Karnataka, India
                </p>
              </div>
            </div>

            <Link
              href="/contact"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#b6d957] px-6 py-3 text-xs font-black text-[#173c29] transition hover:-translate-y-0.5 hover:bg-white"
            >
              Contact Master Crop Care
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-7 text-xs text-[#91a894] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Master Crop Care LLP.
            All rights reserved.
          </p>

          <p className="font-semibold tracking-wide text-[#b6d957]">
            Rooted in Soil. Growing with Science.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-[#f6f5ec] font-sans text-[#17231b] antialiased selection:bg-[#b6d957] selection:text-[#10291d]">
        <TRPCReactProvider>
          <div className="flex min-h-screen flex-col">
            <SiteHeader />

            <main id="main-content" className="flex-1">
              {children}
            </main>

            <SiteFooter />
          </div>
        </TRPCReactProvider>
      </body>
    </html>
  );
}
