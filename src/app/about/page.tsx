import Image from "next/image";
import Link from "next/link";

const strengths = [
  "Pheromone IPM Technologies",
  "Trap Systems",
  "Agri Field Inputs",
  "Farmer-Centric Innovation",
];

const offices = [
  {
    title: "Registered Office",
    address:
      "108, Near SC/ST Hostel, Hunasikatti Road, Shabari Nagar, Ranebennur, Haveri, Karnataka – 581115, India",
  },
  {
    title: "MCC Unit 1",
    address:
      "1 & 2, First Floor, Seebethota, Antharasanahalli, NH-04, Tumakuru, Karnataka – 572106, India",
  },
];

export default function AboutPage() {
  return (
    <main className="overflow-hidden bg-[#f4ead8] text-[#20140b]">
      <section className="relative px-6 py-28">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_10%,#2f6b2f22,transparent_35%),radial-gradient(circle_at_90%_20%,#6b3f1d22,transparent_32%)]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.35em] text-[#6b3f1d]">
              About Master Crop Care LLP
            </p>

            <h1 className="mt-6 max-w-4xl text-6xl font-black leading-[0.95] tracking-[-0.06em] text-green-950 md:text-8xl">
              Crop care built on trust, science and field reality.
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-stone-700">
              Master Crop Care LLP is a modern agriculture company focused on
              sustainable, science-driven crop care technologies for real farming
              conditions.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/products"
                className="rounded-full bg-green-950 px-8 py-4 text-sm font-black text-white transition hover:bg-[#6b3f1d]"
              >
                Explore Products
              </Link>

              <Link
                href="/contact"
                className="rounded-full border border-green-950/20 bg-white/60 px-8 py-4 text-sm font-black text-green-950 transition hover:bg-white"
              >
                Contact MCC
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-[3.5rem] bg-white p-8 shadow-2xl">
              <Image
                src="/logo.png"
                alt="Master Crop Care logo"
                width={520}
                height={520}
                priority
                className="mx-auto object-contain"
              />
            </div>

            <div className="absolute -bottom-7 left-8 rounded-[2rem] bg-green-950 px-7 py-5 text-white shadow-2xl">
              <p className="text-xs font-black uppercase tracking-[0.25em] text-[#d8c09a]">
                Brand Promise
              </p>
              <p className="mt-2 text-xl font-black">
                Supreme Crop Care Solutions; Powered by Innovation.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.3em] text-[#6b3f1d]">
              Company Profile
            </p>

            <h2 className="mt-5 text-5xl font-black leading-[1] tracking-[-0.04em] text-green-950">
              Driving innovation in agriculture.
            </h2>

            <p className="mt-7 text-lg leading-8 text-stone-700">
              MCC delivers advanced crop care solutions including pheromone IPM
              technologies, trap systems, and agricultural field inputs.
            </p>

            <p className="mt-4 text-lg leading-8 text-stone-700">
              Our mission is to support farmers with practical, high-performance
              solutions that improve crop health, yield, and sustainability.
            </p>
          </div>

          <div className="rounded-[3rem] bg-white p-6 shadow-2xl">
            <Image
              src="/brand.png"
              alt="Master Crop Care brand"
              width={760}
              height={520}
              className="rounded-[2.5rem] object-contain"
            />
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-5 md:grid-cols-4">
            {strengths.map((item) => (
              <div
                key={item}
                className="rounded-[2rem] border border-[#6b3f1d]/10 bg-[#f4ead8] p-6 shadow-sm"
              >
                <p className="text-3xl font-black text-green-950">✓</p>
                <h3 className="mt-4 text-lg font-black text-green-950">
                  {item}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-black uppercase tracking-[0.3em] text-[#6b3f1d]">
            Leadership
          </p>

          <div className="mt-6 overflow-hidden rounded-[3rem] bg-green-950 shadow-2xl">
            <div className="grid gap-8 p-8 text-white lg:grid-cols-[0.8fr_1.2fr] lg:p-12">
              <div className="rounded-[2.5rem] bg-white/10 p-8">
                <p className="text-xs font-black uppercase tracking-[0.25em] text-[#d8c09a]">
                  Co-Founder & Director
                </p>

                <h2 className="mt-5 text-5xl font-black tracking-[-0.04em]">
                  Asha Palleda
                </h2>

                <p className="mt-4 text-sm font-bold text-green-100">
                  Women Entrepreneur • Co-Founder & Director
                </p>
              </div>

              <div>
                <p className="text-lg leading-8 text-green-100">
                  Asha Palleda leads innovation, product development and market
                  expansion at Master Crop Care LLP. Her focus areas include
                  pheromone IPM solutions, trap systems and agri-field inputs.
                </p>

                <p className="mt-5 text-lg leading-8 text-green-100">
                  Her vision is to deliver sustainable, high-performance crop
                  care technologies that directly benefit farmers and modern
                  agriculture.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#20140b] px-6 py-24 text-white">
        <div className="mx-auto max-w-5xl text-center">
          <p className="text-xs font-black uppercase tracking-[0.3em] text-[#d8c09a]">
            MCC Vision
          </p>

          <h2 className="mt-5 text-5xl font-black leading-[1] tracking-[-0.04em]">
            A growing agriculture company built on innovation and trust.
          </h2>

          <p className="mt-7 text-lg leading-8 text-[#d8c09a]">
            Since inception, MCC has been committed to supporting farmers with
            technologies that improve productivity, crop health and
            sustainability.
          </p>
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-black uppercase tracking-[0.3em] text-[#6b3f1d]">
            Offices
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {offices.map((office) => (
              <div
                key={office.title}
                className="rounded-[2.5rem] bg-white p-8 shadow-xl"
              >
                <h3 className="text-2xl font-black text-green-950">
                  {office.title}
                </h3>

                <p className="mt-4 leading-8 text-stone-600">
                  {office.address}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}