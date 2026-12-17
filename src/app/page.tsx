import Image from "next/image";
import Link from "next/link";
import Hero from "./_components/Hero";
import LogoIntro from "./_components/LogoIntro";

const categories = [
  {
    number: "01",
    title: "Pheromone Lures",
    description:
      "Targeted monitoring solutions designed to support informed pest monitoring and management.",
    image: "/lure.png",
    href: "/products",
  },
  {
    number: "02",
    title: "Trap Systems",
    description:
      "Practical crop protection and pest monitoring systems for agricultural applications.",
    image: "/trap.png",
    href: "/products",
  },
  {
    number: "03",
    title: "Agricultural Inputs",
    description:
      "Agricultural solutions developed to support crop health and responsible farming.",
    image: "/input.png",
    href: "/products",
  },
];

const partners = [
  { name: "Partner 1", image: "/p1.png" },
  { name: "Partner 2", image: "/p2.png" },
  { name: "SeedWise", image: "/seedwise.png" },
];

const approach = [
  {
    number: "01",
    title: "Understand",
    description:
      "Recognise agricultural challenges and field requirements.",
  },
  {
    number: "02",
    title: "Identify",
    description:
      "Focus on appropriate crop-care and pest-monitoring needs.",
  },
  {
    number: "03",
    title: "Recommend",
    description:
      "Explore practical solutions for specific applications.",
  },
  {
    number: "04",
    title: "Support",
    description:
      "Promote informed and responsible agricultural practices.",
  },
];

export default function HomePage() {
  return (
    <main className="overflow-hidden bg-[#F7F8F2] text-[#173B2B]">
      <LogoIntro />

      {/* HERO */}
      <Hero />

      {/* PARTNER SECTION */}
      <section
        aria-label="Our partners"
        className="border-b border-[#173B2B]/10 bg-white py-12 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-10 text-center">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.28em] text-[#829183]">
              Trusted Partnerships
            </p>
            <h2 className="mt-3 text-xl font-bold tracking-tight text-[#173B2B] sm:text-2xl">
              Working Together for Agriculture
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-10 sm:gap-x-20 lg:gap-x-28">
            {partners.map((partner) => (
              <div
                key={partner.name}
                className="relative h-16 w-36 opacity-80 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0 sm:h-20 sm:w-44"
              >
                <Image
                  src={partner.image}
                  alt={`${partner.name} logo`}
                  fill
                  sizes="176px"
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="py-20 sm:py-28 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-10">
          <div className="max-w-2xl">
            <div className="mb-6 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#A3C644]" />
              <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#718B45]">
                About Master Crop Care
              </p>
            </div>

            <h2 className="text-4xl font-extrabold leading-[1.12] tracking-[-0.04em] sm:text-5xl lg:text-[3.65rem]">
              Growing a better future through smarter crop care.
            </h2>

            <p className="mt-7 max-w-xl text-base leading-8 text-[#647568] sm:text-lg">
              We focus on agricultural solutions that support crop
              protection, pest monitoring and sustainable farming.
              Our approach combines practical products with a
              commitment to helping agriculture move forward.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <Link
                href="/about"
                className="inline-flex items-center gap-3 rounded-full bg-[#173B2B] px-7 py-4 text-sm font-extrabold text-white shadow-md shadow-[#173B2B]/10 transition duration-300 hover:-translate-y-1 hover:bg-[#315D3B]"
              >
                Discover Our Approach
                <span aria-hidden="true">↗</span>
              </Link>

              <span className="text-xs font-bold tracking-wide text-[#829183]">
                Science. Nature. Growth.
              </span>
            </div>
          </div>

          {/* BRAND IMAGE */}
          <div className="relative min-h-[340px] overflow-hidden rounded-[1.75rem] border border-[#173B2B]/5 bg-[#E5EADC] sm:min-h-[440px] lg:min-h-[500px]">
            <div className="absolute inset-0 bg-gradient-to-br from-[#DCE8D5] via-[#E8EEE1] to-[#F1F3E9]" />

            <Image
              src="/brand.png"
              alt="Master Crop Care brand"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="relative z-10 object-contain p-8 sm:p-12 lg:p-14"
            />

            <div className="absolute bottom-5 left-5 z-20 max-w-[85%] rounded-xl border border-white/70 bg-white/90 px-5 py-4 shadow-sm backdrop-blur-md sm:bottom-7 sm:left-7">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#718575]">
                Our Philosophy
              </p>
              <p className="mt-1 text-sm font-extrabold text-[#173B2B] sm:text-base">
                Rooted in Science. Focused on Growth.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTS SECTION */}
      <section className="bg-[#EDF1E7] py-20 sm:py-28 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <div className="mb-12 flex flex-col justify-between gap-7 lg:mb-16 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="mb-6 flex items-center gap-3">
                <span className="h-[2px] w-10 bg-[#A3C644]" />
                <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#718B45]">
                  What We Offer
                </p>
              </div>

              <h2 className="text-4xl font-extrabold leading-[1.12] tracking-[-0.04em] sm:text-5xl">
                Solutions for modern agriculture.
              </h2>

              <p className="mt-5 max-w-xl text-base leading-8 text-[#66786A] sm:text-lg">
                Explore our range of agricultural products and
                crop-care solutions developed for modern farming needs.
              </p>
            </div>

            <Link
              href="/products"
              className="inline-flex w-fit shrink-0 items-center gap-3 rounded-full border border-[#A8B99E] bg-white/50 px-6 py-3.5 text-sm font-extrabold text-[#315D3B] transition duration-300 hover:border-[#173B2B] hover:bg-[#173B2B] hover:text-white"
            >
              View All Products
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <Link
                key={category.title}
                href={category.href}
                className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-[#173B2B]/10 bg-white transition duration-300 hover:-translate-y-2 hover:border-[#A3C644]/60 hover:shadow-xl hover:shadow-[#173B2B]/10"
              >
                <div className="relative h-64 overflow-hidden bg-[#E5EADC] sm:h-72">
                  <span className="absolute left-5 top-5 z-10 rounded-full border border-white/70 bg-white/90 px-4 py-2 text-[10px] font-extrabold tracking-[0.15em] text-[#52675A] backdrop-blur-sm">
                    {category.number}
                  </span>

                  <Image
                    src={category.image}
                    alt={category.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-contain p-8 transition duration-500 group-hover:scale-110"
                  />
                </div>

                <div className="flex flex-1 flex-col p-7 sm:p-8">
                  <h3 className="text-xl font-extrabold tracking-tight sm:text-2xl">
                    {category.title}
                  </h3>

                  <p className="mt-4 flex-1 text-sm leading-7 text-[#66786A]">
                    {category.description}
                  </p>

                  <div className="mt-7 flex items-center justify-between border-t border-[#173B2B]/10 pt-5">
                    <span className="text-sm font-extrabold text-[#527B36]">
                      Explore Solution
                    </span>

                    <span
                      aria-hidden="true"
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E5EADC] text-[#315D3B] transition duration-300 group-hover:bg-[#173B2B] group-hover:text-white"
                    >
                      ↗
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="relative overflow-hidden bg-[#102D20] py-20 text-white sm:py-28 lg:py-32">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full bg-[#76A847]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20">
            <div className="max-w-xl">
              <div className="mb-6 flex items-center gap-3">
                <span className="h-[2px] w-10 bg-[#A3C644]" />
                <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#B6D957]">
                  Our Approach
                </p>
              </div>

              <h2 className="text-4xl font-extrabold leading-[1.12] tracking-[-0.04em] sm:text-5xl">
                Practical thinking.
                <span className="mt-2 block text-[#B6D957]">
                  Responsible farming.
                </span>
              </h2>

              <p className="mt-7 text-base leading-8 text-white/65 sm:text-lg">
                Effective crop care begins with understanding
                agricultural challenges. We focus on practical
                innovation, informed product selection and
                responsible agricultural practices.
              </p>

              <Link
                href="/about"
                className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#B6D957] px-7 py-4 text-sm font-extrabold text-[#102D20] transition duration-300 hover:-translate-y-1 hover:bg-white"
              >
                Learn About Us
                <span aria-hidden="true">↗</span>
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {approach.map((item) => (
                <div
                  key={item.number}
                  className="group flex min-h-[190px] flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.05] p-7 transition duration-300 hover:border-[#A3C644]/50 hover:bg-white/[0.09] sm:p-8"
                >
                  <span className="text-sm font-extrabold tracking-widest text-[#B6D957]">
                    {item.number}
                  </span>

                  <div>
                    <h3 className="text-xl font-extrabold sm:text-2xl">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-white/55">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="px-6 py-20 sm:px-8 sm:py-28 lg:px-10 lg:py-32">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[1.75rem] border border-[#173B2B]/5 bg-[#E5EADC] px-7 py-16 text-center sm:px-12 sm:py-20 lg:px-20">
          <div className="pointer-events-none absolute -right-20 -top-32 h-72 w-72 rounded-full bg-[#A3C644]/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-[#A3C644]/15 blur-3xl" />

          <div className="relative mx-auto max-w-3xl">
            <div className="mb-6 flex items-center justify-center gap-3">
              <span className="h-[2px] w-8 bg-[#A3C644]" />
              <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#718B45]">
                Let&apos;s Connect
              </p>
              <span className="h-[2px] w-8 bg-[#A3C644]" />
            </div>

            <h2 className="text-4xl font-extrabold leading-[1.12] tracking-[-0.04em] sm:text-5xl lg:text-[3.5rem]">
              Let&apos;s work together towards better agriculture.
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#627568] sm:text-lg">
              Connect with Master Crop Care to explore our products,
              discuss your agricultural requirements and learn
              more about our solutions.
            </p>

            <Link
              href="/contact"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#173B2B] px-9 py-4 text-sm font-extrabold text-white shadow-lg shadow-[#173B2B]/15 transition duration-300 hover:-translate-y-1 hover:bg-[#315D3B]"
            >
              Contact Our Team
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}