
import Image from "next/image";
import Link from "next/link";
import Hero from "./_components/Hero";

const categories = [
  {
    title: "Pheromone Lures",
    description:
      "Targeted monitoring solutions to support effective and informed pest management.",
    image: "/lure.png",
    href: "/products",
  },
  {
    title: "Trap Systems",
    description:
      "Practical crop protection and pest monitoring systems for agricultural applications.",
    image: "/trap.png",
    href: "/products",
  },
  {
    title: "Agricultural Inputs",
    description:
      "Agricultural solutions designed to support crop health and responsible farming.",
    image: "/input.png",
    href: "/products",
  },
];

const partners = ["/p1.png", "/p2.png", "/p1.png", "/p2.png"];

export default function HomePage() {
  return (
    <main className="overflow-hidden bg-[#f7f8f2] text-[#173b2b]">
      {/* HERO */}
      <Hero />

      {/* PARTNERS */}
      <section className="border-b border-[#173b2b]/10 bg-white py-12">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
          <p className="mb-8 text-center text-xs font-bold uppercase tracking-[0.25em] text-[#66806e]">
            Our Partners
          </p>

          <div className="flex flex-wrap items-center justify-center gap-12 md:gap-20">
            {partners.map((partner, index) => (
              <div
                key={`${partner}-${index}`}
                className="relative h-16 w-32 opacity-75 grayscale transition hover:opacity-100 hover:grayscale-0"
              >
                <Image
                  src={partner}
                  alt={`Master Crop Care partner ${index + 1}`}
                  fill
                  sizes="128px"
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BRAND INTRODUCTION */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 sm:px-10 lg:grid-cols-2 lg:px-16">
          <div>
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-[#789044]">
              About Master Crop Care
            </p>

            <h2 className="max-w-xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Growing a better future through smarter crop care.
            </h2>

            <p className="mt-7 max-w-xl text-lg leading-8 text-[#52675a]">
              We focus on agricultural solutions that support crop
              protection, pest monitoring and sustainable farming.
              Our approach combines practical products with a
              commitment to helping agriculture move forward.
            </p>

            <Link
              href="/about"
              className="mt-9 inline-flex items-center gap-3 font-bold text-[#315d3b] transition hover:gap-5"
            >
              Discover Our Approach
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="relative min-h-[380px] overflow-hidden rounded-3xl bg-[#e5eadc]">
            <Image
              src="/brand.png"
              alt="Master Crop Care"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-contain p-8"
            />
          </div>
        </div>
      </section>

      {/* PRODUCT CATEGORIES */}
      <section className="bg-[#edf1e7] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-[#789044]">
                What We Offer
              </p>

              <h2 className="max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">
                Solutions for modern agriculture.
              </h2>
            </div>

            <Link
              href="/products"
              className="font-bold text-[#315d3b] transition hover:underline"
            >
              View All Products →
            </Link>
          </div>

          <div className="grid gap-7 md:grid-cols-3">
            {categories.map((category) => (
              <Link
                key={category.title}
                href={category.href}
                className="group overflow-hidden rounded-3xl border border-[#173b2b]/10 bg-white transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="relative h-64 overflow-hidden bg-[#e5eadc]">
                  <Image
                    src={category.image}
                    alt={category.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-contain p-8 transition duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="p-8">
                  <h3 className="text-2xl font-bold">
                    {category.title}
                  </h3>

                  <p className="mt-4 leading-7 text-[#66786a]">
                    {category.description}
                  </p>

                  <span className="mt-7 inline-flex items-center gap-2 font-bold text-[#527b36] transition group-hover:gap-4">
                    Explore
                    <span aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="bg-[#102d20] py-24 text-white sm:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 sm:px-10 lg:grid-cols-2 lg:items-center lg:px-16">
          <div>
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-lime-300">
              Our Approach
            </p>

            <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Practical thinking.
              <span className="block text-lime-300">
                Responsible farming.
              </span>
            </h2>

            <p className="mt-7 max-w-xl text-lg leading-8 text-white/70">
              We believe effective crop care starts with understanding
              agricultural challenges and choosing appropriate
              solutions. Our focus is on practical innovation and
              responsible agricultural practices.
            </p>

            <Link
              href="/about"
              className="mt-9 inline-flex rounded-full bg-lime-400 px-8 py-4 font-bold text-[#102d20] transition hover:bg-lime-300"
            >
              Learn About Us
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              "Crop Protection",
              "Pest Monitoring",
              "Practical Solutions",
              "Sustainable Focus",
            ].map((item, index) => (
              <div
                key={item}
                className="flex min-h-40 flex-col justify-between rounded-2xl border border-white/15 bg-white/[0.06] p-6"
              >
                <span className="text-sm font-semibold text-lime-300">
                  0{index + 1}
                </span>

                <h3 className="text-xl font-bold">{item}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="bg-[#f7f8f2] px-6 py-24 sm:px-10 sm:py-32">
        <div className="mx-auto max-w-5xl rounded-[2rem] bg-[#dfe9d4] px-7 py-16 text-center sm:px-16">
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-[#668044]">
            Let’s Connect
          </p>

          <h2 className="mx-auto max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Let’s work together towards better agriculture.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-[#52675a]">
            Get in touch with Master Crop Care to learn more about
            our products and agricultural solutions.
          </p>

          <Link
            href="/contact"
            className="mt-9 inline-flex rounded-full bg-[#173b2b] px-9 py-4 font-bold text-white transition hover:bg-[#315d3b]"
          >
            Contact Our Team
          </Link>
        </div>
      </section>
    </main>
  );
}
