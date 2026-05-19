"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

const modules = [
  {
    title: "Products",
    eyebrow: "Catalog Control",
    desc: "Create, edit, upload and manage products shown on the public website.",
    href: "/admin/products",
    count: "01",
  },
  {
    title: "Blog",
    eyebrow: "Content Studio",
    desc: "Publish crop care articles, farming notes and technical updates.",
    href: "/admin/blog",
    count: "02",
  },
  {
    title: "Messages",
    eyebrow: "Customer Leads",
    desc: "Review enquiries, contact requests and business opportunities.",
    href: "/admin/messages",
    count: "03",
  },
  {
    title: "Website",
    eyebrow: "Public View",
    desc: "Open the live website and check customer-facing experience.",
    href: "/",
    count: "04",
  },
];

export default function AdminDashboard() {
  const router = useRouter();

  useEffect(() => {
    const admin = localStorage.getItem("admin");

    if (!admin) {
      router.replace("/admin/login");
    }
  }, [router]);

  const logout = () => {
    localStorage.removeItem("admin");
    router.push("/");
  };

  return (
    <main className="min-h-screen bg-[#f4ead8] px-6 py-8 text-[#20140b]">
      <div className="mx-auto max-w-7xl">
        <section className="relative overflow-hidden rounded-[3rem] bg-[#102015] p-8 text-white shadow-2xl md:p-12">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_10%,#78b56a55,transparent_30%),radial-gradient(circle_at_90%_90%,#8a552988,transparent_38%)]" />

          <div className="relative z-10 flex flex-wrap items-start justify-between gap-8">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.35em] text-[#f3d9a5]">
                Master Crop Care LLP
              </p>

              <h1 className="mt-5 max-w-3xl text-5xl font-black leading-[0.95] tracking-[-0.05em] md:text-7xl">
                Business Control
                <br />
                Center
              </h1>

              <p className="mt-6 max-w-xl text-sm leading-7 text-[#d8c09a]">
                Premium admin workspace for product catalog, customer enquiries,
                content publishing and website operations.
              </p>
            </div>

            <div className="flex gap-3">
              <Link
                href="/"
                className="rounded-full border border-white/15 bg-white/10 px-6 py-3 text-sm font-black text-white backdrop-blur transition hover:bg-white hover:text-[#102015]"
              >
                View Website
              </Link>

              <button
                onClick={logout}
                className="rounded-full bg-[#f4ead8] px-6 py-3 text-sm font-black text-[#102015] transition hover:bg-[#f3d9a5]"
              >
                Logout
              </button>
            </div>
          </div>

          <div className="relative z-10 mt-12 grid gap-4 md:grid-cols-3">
            <div className="rounded-[2rem] border border-white/10 bg-white/10 p-5 backdrop-blur">
              <p className="text-xs font-black uppercase tracking-[0.2em] text-[#f3d9a5]">
                Access
              </p>
              <h2 className="mt-3 text-3xl font-black">Admin</h2>
              <p className="mt-2 text-sm text-[#d8c09a]">Full dashboard access</p>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/10 p-5 backdrop-blur">
              <p className="text-xs font-black uppercase tracking-[0.2em] text-[#f3d9a5]">
                Status
              </p>
              <h2 className="mt-3 text-3xl font-black">Online</h2>
              <p className="mt-2 text-sm text-[#d8c09a]">System ready</p>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/10 p-5 backdrop-blur">
              <p className="text-xs font-black uppercase tracking-[0.2em] text-[#f3d9a5]">
                Modules
              </p>
              <h2 className="mt-3 text-3xl font-black">04</h2>
              <p className="mt-2 text-sm text-[#d8c09a]">Management sections</p>
            </div>
          </div>
        </section>

        <section className="mt-10">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.3em] text-[#6b3f1d]">
                Workspace
              </p>

              <h2 className="mt-2 text-4xl font-black tracking-[-0.04em] text-green-950">
                Management Modules
              </h2>
            </div>

            <p className="max-w-md text-sm leading-6 text-stone-600">
              Choose a module to manage products, content, customer enquiries
              or public website preview.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {modules.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group relative overflow-hidden rounded-[2.5rem] border border-[#6b3f1d]/10 bg-white p-7 shadow-sm transition duration-500 hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="absolute right-7 top-6 text-7xl font-black text-[#6b3f1d]/10 transition group-hover:text-green-900/10">
                  {item.count}
                </div>

                <p className="text-xs font-black uppercase tracking-[0.25em] text-[#6b3f1d]">
                  {item.eyebrow}
                </p>

                <h3 className="mt-5 text-4xl font-black tracking-[-0.04em] text-green-950">
                  {item.title}
                </h3>

                <p className="mt-4 max-w-md text-sm leading-7 text-stone-600">
                  {item.desc}
                </p>

                <div className="mt-8 inline-flex rounded-full bg-green-950 px-6 py-3 text-sm font-black text-white transition group-hover:bg-[#6b3f1d]">
                  Open Module →
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}