
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-[680px] items-center overflow-hidden bg-[#10291d] text-white sm:min-h-[740px]">

      {/* Static poster fallback */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/agriculture-poster.jpg')",
        }}
        aria-hidden="true"
      />

      {/* Agriculture background video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/images/agriculture-poster.jpg"
        aria-hidden="true"
        className="absolute inset-0 z-0 h-full w-full object-cover motion-reduce:hidden"
      >
        <source
          src="/videos/agriculture-hero.mp4"
          type="video/mp4"
        />
      </video>

      {/* Dark overlay */}
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#071b12]/95 via-[#10291d]/75 to-[#10291d]/35" />

      {/* Hero content */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-6 py-28 sm:px-10 lg:px-16">
        <div className="max-w-3xl">

          <p className="mb-6 text-sm font-semibold uppercase tracking-[0.3em] text-lime-300">
            The Master Crop Care
          </p>

          <h1 className="text-5xl font-bold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
            Smarter Crop Care.
            <span className="mt-2 block text-lime-300">
              Sustainable Agriculture.
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/85 sm:text-xl">
            Innovative agricultural solutions designed to support
            effective pest management, healthier crops and
            sustainable farming practices.
          </p>

          {/* Call to action */}
          <div className="mt-10 flex flex-wrap gap-4">

            <Link
              href="/products"
              className="rounded-full bg-lime-400 px-8 py-4 font-semibold text-[#10291d] transition duration-300 hover:-translate-y-1 hover:bg-lime-300"
            >
              Explore Products
              <span className="ml-2" aria-hidden="true">→</span>
            </Link>

            <Link
              href="/contact"
              className="rounded-full border border-white/60 px-8 py-4 font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#10291d]"
            >
              Contact Us
            </Link>

          </div>
        </div>
      </div>
    </section>
  );
}
