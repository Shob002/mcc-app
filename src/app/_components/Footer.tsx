
import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Blog", href: "/blog" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="w-full bg-[#102D20] text-white">
      {/* TOP ACCENT */}
      <div className="h-1 w-full bg-[#A3C644]" />

      <div className="w-full px-6 py-16 sm:px-10 lg:px-16 xl:px-24">
        <div className="mx-auto grid w-full max-w-[1600px] grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">

          {/* BRAND */}
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src="/logo.png"
                alt="Master Crop Care logo"
                width={54}
                height={54}
                className="h-[54px] w-[54px] object-contain"
              />

              <span className="text-xl font-extrabold tracking-tight text-white">
                MASTER CROP CARE
              </span>
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-8 text-gray-300">
              Innovative agricultural solutions supporting healthier crops,
              responsible farming and sustainable agriculture.
            </p>

            <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-[#A3C644]" />
              <span className="text-xs font-semibold tracking-wide text-gray-200">
                SMART AGRICULTURAL SOLUTIONS
              </span>
            </div>
          </div>

          {/* EXPLORE */}
          <div>
            <h3 className="mb-7 text-base font-extrabold tracking-wide text-white">
              Explore
            </h3>

            <ul className="space-y-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm font-medium text-gray-300 transition duration-200 hover:translate-x-1 hover:text-[#B7D957]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* OUR FOCUS */}
          <div>
            <h3 className="mb-7 text-base font-extrabold tracking-wide text-white">
              Our Focus
            </h3>

            <ul className="space-y-4 text-sm font-medium text-gray-300">
              <li>Crop Care Solutions</li>
              <li>Agricultural Products</li>
              <li>Farm Productivity</li>
              <li>Sustainable Agriculture</li>
              <li>Farmer Support</li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="mb-7 text-base font-extrabold tracking-wide text-white">
              Get in Touch
            </h3>

            <div className="space-y-5 text-sm leading-7 text-gray-300">
              <div>
                <p className="mb-1 font-bold text-white">Call Us</p>
                <a
                  href="tel:+918147341645"
                  className="block transition hover:text-[#B7D957]"
                >
                  +91 8147341645
                </a>
                <a
                  href="tel:+919310908084"
                  className="block transition hover:text-[#B7D957]"
                >
                  +91 9310908084
                </a>
              </div>

              <div>
                <p className="mb-1 font-bold text-white">Email</p>
                <a
                  href="mailto:info@themasterbag.com"
                  className="break-all transition hover:text-[#B7D957]"
                >
                  info@themasterbag.com
                </a>
              </div>

              <div>
                <p className="mb-1 font-bold text-white">Office Location</p>
                <p>Tumkur, Karnataka, India</p>
              </div>
            </div>
          </div>
        </div>

        {/* CONTACT CTA */}
        <div className="mx-auto mt-16 flex w-full max-w-[1600px] flex-col items-start justify-between gap-6 rounded-2xl border border-white/15 bg-white/[0.06] p-7 sm:flex-row sm:items-center sm:p-9">
          <div>
            <h3 className="text-xl font-extrabold text-white">
              Looking for agricultural solutions?
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-300">
              Connect with Master Crop Care for more information.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-3 rounded-full bg-[#A3C644] px-7 py-3.5 text-sm font-extrabold text-[#102D20] transition duration-300 hover:-translate-y-1 hover:bg-[#B7D957]"
          >
            Contact Us <span className="text-lg">↗</span>
          </Link>
        </div>

        {/* COPYRIGHT AND ADMIN LOGIN */}
        <div className="mx-auto mt-12 flex w-full max-w-[1600px] flex-col items-center justify-between gap-5 border-t border-white/15 pt-7 text-center sm:flex-row sm:text-left">
          <p className="text-xs font-medium leading-6 text-gray-400">
            © {new Date().getFullYear()} Master Crop Care LLP. All rights
            reserved.
          </p>

          <Link
            href="/admin/login"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-xs font-bold text-gray-200 transition hover:border-[#A3C644] hover:text-[#B7D957]"
          >
            ⚙ Admin Login
          </Link>
        </div>
      </div>
    </footer>
  );
}
