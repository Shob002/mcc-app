
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E8EDE7] bg-white">
      <nav
        className="mx-auto flex h-[88px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-10 xl:px-12"
        aria-label="Main navigation"
      >
        {/* BRAND */}
        <Link
          href="/"
          onClick={() => setMobileMenuOpen(false)}
          className="flex shrink-0 items-center gap-3"
        >
          <Image
            src="/logo.png"
            alt="Master Crop Care logo"
            width={56}
            height={56}
            priority
            className="h-13 w-13 object-contain"
          />

          <span className="whitespace-nowrap text-[19px] font-extrabold tracking-[-0.7px] text-[#163B29]">
            MASTER CROP CARE
          </span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden h-full items-center gap-6 xl:gap-9 lg:flex">
          {navLinks.map((item) => {
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative flex h-full items-center text-[17px] font-extrabold tracking-tight transition-colors duration-200 xl:text-[18px] ${
                  active
                    ? "text-[#102D20]"
                    : "text-[#26382D] hover:text-[#4C741F]"
                }`}
              >
                {item.label}

                <span
                  className={`absolute bottom-0 left-0 h-[4px] w-full rounded-t-full bg-[#A3C644] transition-transform duration-200 ${
                    active ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </Link>
            );
          })}
        </div>

        {/* DESKTOP CTA */}
        <Link
          href="/contact"
          className="hidden items-center justify-center gap-2 rounded-md bg-[#163B29] px-5 py-3.5 text-[15px] font-extrabold text-white transition-colors duration-200 hover:bg-[#28563B] xl:px-6 lg:inline-flex"
        >
          Get in Touch
          <span>↗</span>
        </Link>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="flex h-11 w-11 items-center justify-center rounded-md border border-[#DCE5D7] text-[#163B29] hover:bg-[#F3F6EF] lg:hidden"
        >
          {mobileMenuOpen ? (
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          ) : (
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </nav>

      {/* MOBILE NAVIGATION */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[#E8EDE7] bg-white px-5 py-4 shadow-lg lg:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col">
            {navLinks.map((item) => {
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`border-b border-[#EDF0EA] px-3 py-4 text-[18px] font-extrabold transition-colors ${
                    active
                      ? "border-l-[4px] border-l-[#A3C644] bg-[#F5F8EF] text-[#163B29]"
                      : "text-[#26382D] hover:bg-[#F8FAF6]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-5 flex items-center justify-center gap-2 rounded-md bg-[#163B29] px-6 py-4 text-[16px] font-extrabold text-white hover:bg-[#28563B]"
            >
              Get in Touch ↗
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
