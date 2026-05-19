import Image from "next/image";
import Link from "next/link";

const partners = ["/p1.png", "/p2.png", "/p1.png", "/p2.png"];

const categories = [
  {
    title: "Pheromone Lures",
    text: "Species-focused lure systems for crop pest monitoring, early detection, and IPM-based control.",
    image: "/lure.png",
  },
  {
    title: "Trap Systems",
    text: "Field-ready trap designs for surveillance, mass trapping, and practical farmer-level crop protection.",
    image: "/trap.png",
  },
  {
    title: "Agri Inputs",
    text: "Essential crop-care inputs built for soil strength, plant health, and sustainable farm productivity.",
    image: "/input.png",
  },
];

const stats = [
  { value: "IPM", label: "Focused Solutions" },
  { value: "Field", label: "Ready Products" },
  { value: "MCC", label: "Trusted Crop Care" },
];

const principles = [
  "Precision pest monitoring",
  "Farmer-ready application",
  "Sustainable crop protection",
  "Science-led agri innovation",
];

export default function HomePage() {
  return (
    <main className="overflow-hidden bg-[#f4ead8] text-[#22140b]">
     {/* HERO */}
      <section className="relative overflow-hidden bg-[#f3ead7] px-6 py-28">
  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,#2f6b2f22,transparent_35%),radial-gradient(circle_at_bottom_right,#6b3f1d26,transparent_38%)]" />

  <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1fr_0.9fr]">
    <div>
      <p className="text-sm font-black uppercase tracking-[0.3em] text-[#6b3f1d]">
        Master Crop Care LLP
      </p>

      <h1 className="mt-6 max-w-4xl text-6xl font-black leading-[0.95] tracking-[-0.06em] text-[#102015] md:text-8xl">
        Crop Care,
        <br />
        Engineered Better.
      </h1>

      <p className="mt-7 max-w-xl text-lg leading-8 text-stone-700">
        Premium pheromone lures, trap systems, and agri-input solutions for
        sustainable crop protection and practical field performance.
      </p>

      <div className="mt-9 flex flex-wrap gap-4">
        <Link
          href="/products"
          className="rounded-full bg-[#102015] px-8 py-4 text-sm font-black text-white transition hover:bg-[#6b3f1d]"
        >
          Explore Products
        </Link>

        <Link
          href="/contact"
          className="rounded-full border border-[#102015]/20 px-8 py-4 text-sm font-black text-[#102015] transition hover:bg-white"
        >
          Contact Us
        </Link>
      </div>
    </div>

    <div className="relative">
      <div className="rounded-[3rem] bg-white p-6 shadow-2xl">
        <Image
          src="/brand.png"
          alt="Master Crop Care"
          width={760}
          height={560}
          priority
          className="object-contain"
        />
      </div>

      <div className="absolute -bottom-6 left-8 rounded-2xl bg-[#102015] px-6 py-4 text-white shadow-xl">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#d8c09a]">
          Brand Promise
        </p>
        <p className="mt-1 text-lg font-black">
          Rooted in Soil. Growing with Science.
        </p>
      </div>
    </div>
  </div>
</section>

      {/* PARTNERS */}
      <section className="border-b border-[#6b3f1d]/10 bg-white py-14">
        <div className="mb-9 text-center">
          <p className="text-xs font-black uppercase tracking-[0.3em] text-[#6b3f1d]">
            Associated Partners
          </p>
          <h2 className="mt-3 text-4xl font-black tracking-tight text-green-950">
            Trusted Collaborations
          </h2>
        </div>

        <div className="flex w-max animate-scroll gap-8">
          {[...partners, ...partners, ...partners].map((src, index) => (
            <div
              key={`${src}-${index}`}
              className="flex h-24 w-60 shrink-0 items-center justify-center rounded-4xl border border-[#6b3f1d]/10 bg-[#f4ead8] p-5 shadow-sm"
            >
              <Image
                src={src}
                alt="Associated partner"
                width={180}
                height={80}
                className="object-contain"
              />
            </div>
          ))}
        </div>
      </section>

      {/* BRAND */}
      <section className="px-6 py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.3em] text-[#6b3f1d]">
              Brand Intelligence
            </p>

            <h2 className="mt-5 text-5xl font-black leading-none tracking-[-0.04em] text-green-950">
              Brown is the ground.
              <br />
              Green is the future.
            </h2>

            <p className="mt-7 text-lg leading-8 text-stone-700">
              MCC’s brand language is built on agricultural contrast. Brown
              represents soil intelligence, farmer trust, and field reality.
              Green represents crop vitality, biological balance, and
              innovation-led productivity.
            </p>

            <div className="mt-8 grid gap-3">
              {principles.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-[#6b3f1d]/10 bg-white px-5 py-4 text-sm font-black text-green-950 shadow-sm"
                >
                  ✓ {item}
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-[2.5rem] bg-[#6b3f1d] p-8 text-white shadow-2xl">
              <p className="text-xs font-black uppercase tracking-[0.25em] text-[#f3d9a5]">
                Brown
              </p>
              <h3 className="mt-4 text-3xl font-black">Soil Authority</h3>
              <p className="mt-4 leading-7 text-[#ead6b7]">
                Roots, stability, ground truth, farmer confidence, and practical
                field understanding.
              </p>
            </div>

            <div className="rounded-[2.5rem] bg-green-950 p-8 text-white shadow-2xl">
              <p className="text-xs font-black uppercase tracking-[0.25em] text-green-200">
                Green
              </p>
              <h3 className="mt-4 text-3xl font-black">Growth Science</h3>
              <p className="mt-4 leading-7 text-green-100">
                Plant health, pest balance, sustainability, productivity, and
                future-ready farming.
              </p>
            </div>

            <div className="rounded-[2.5rem] border border-[#6b3f1d]/10 bg-white p-8 shadow-xl sm:col-span-2">
              <p className="text-xs font-black uppercase tracking-[0.25em] text-[#6b3f1d]">
                MCC Positioning
              </p>
              <h3 className="mt-4 text-3xl font-black text-green-950">
                Inspired by Nature. Engineered for Agriculture.
              </h3>
              <p className="mt-4 leading-7 text-stone-700">
                A premium crop-care brand system that connects pheromone
                technology, agri inputs, and farmer outcomes through practical
                science.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="bg-white px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-black uppercase tracking-[0.3em] text-[#6b3f1d]">
              Crop Care Portfolio
            </p>

            <h2 className="mt-5 text-5xl font-black leading-none tracking-[-0.04em] text-green-950">
              Practical technologies for healthier crops.
            </h2>

            <p className="mt-6 text-stone-600">
              MCC focuses on agricultural categories that support IPM, crop
              protection, pest monitoring, soil health, and sustainable farming.
            </p>
          </div>

          <div className="mt-16 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((item, index) => (
              <article
                key={item.title}
                className="group relative overflow-hidden rounded-[3rem] border border-[#6b3f1d]/10 bg-[#f4ead8] p-6 shadow-sm transition duration-500 hover:-translate-y-3 hover:shadow-2xl"
              >
                <div className="absolute right-6 top-6 text-6xl font-black text-[#6b3f1d]/10">
                  0{index + 1}
                </div>

                <div className="relative flex h-56 items-center justify-center rounded-[2.5rem] bg-white">
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={260}
                    height={190}
                    className="h-full w-full object-contain p-6 transition duration-500 group-hover:scale-110"
                  />
                </div>

                <div className="relative mt-7">
                  <h3 className="text-2xl font-black text-green-950">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-stone-600">
                    {item.text}
                  </p>

                  <Link
                    href="/products"
                    className="mt-6 inline-flex rounded-full bg-green-950 px-5 py-3 text-sm font-black text-white transition hover:bg-[#6b3f1d]"
                  >
                    View Products
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-28">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[3.5rem] bg-[linear-gradient(135deg,#102015,#2f6b2f,#6b3f1d)] p-12 text-center text-white shadow-2xl md:p-16">
          <div className="absolute left-[-10%] top-[-30%] h-80 w-80 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute bottom-[-30%] right-[-10%] h-80 w-80 rounded-full bg-[#f3d9a5]/20 blur-3xl" />

          <div className="relative">
            <p className="text-xs font-black uppercase tracking-[0.3em] text-[#f3d9a5]">
              Work With MCC
            </p>

            <h2 className="mx-auto mt-5 max-w-4xl text-5xl font-black leading-none tracking-[-0.04em]">
              Build stronger crops with field-ready science.
            </h2>

            <p className="mx-auto mt-6 max-w-2xl leading-7 text-[#ead6b7]">
              Connect with Master Crop Care for pheromone IPM, traps, agri
              inputs, and practical crop-care support.
            </p>

            <Link
              href="/contact"
              className="mt-10 inline-flex rounded-full bg-white px-10 py-4 font-black text-[#2b1a10] shadow-xl transition hover:-translate-y-1 hover:bg-[#f3d9a5]"
            >
              Contact Now
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}