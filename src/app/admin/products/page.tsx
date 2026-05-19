"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import ProductManager from "../_components/ProductManager";
import { api } from "~/trpc/react";

export default function AdminProductsPage() {
  const router = useRouter();

  const {
    data: products = [],
    isLoading,
  } = api.product.getAll.useQuery();

  useEffect(() => {
    const admin =
      localStorage.getItem("admin");

    if (!admin) {
      router.replace(
        "/admin/login",
      );
    }
  }, [router]);

  const logout = () => {
    localStorage.removeItem(
      "admin",
    );

    router.push("/");
  };

  return (
    <main className="min-h-screen bg-[#f7f3ec] px-6 py-10">

      <div className="mx-auto max-w-7xl">

        <div className="overflow-hidden rounded-4xl bg-gradient-to-r from-[#14351f] via-[#1f5c32] to-[#6b3f1d] p-8 shadow-2xl">

          <div className="flex flex-wrap items-center justify-between gap-6">

            <div>

              <p className="font-black uppercase tracking-[0.3em] text-green-100">
                MASTER CROP CARE LLP
              </p>

              <h1 className="mt-3 text-4xl font-black text-white md:text-5xl">
                Product Management
              </h1>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-green-50">
                Add, edit, delete and manage
                products dynamically.
                Products saved here will
                automatically reflect on
                public products page.
              </p>

            </div>

            <div className="flex flex-wrap gap-3">

              <Link
                href="/products"
                className="rounded-full bg-white px-6 py-3 text-sm font-black text-green-950 transition hover:scale-105"
              >
                View Products
              </Link>

              <Link
                href="/admin"
                className="rounded-full bg-green-100 px-6 py-3 text-sm font-black text-green-950 transition hover:scale-105"
              >
                Dashboard
              </Link>

              <button
                onClick={logout}
                className="rounded-full bg-red-600 px-6 py-3 text-sm font-black text-white transition hover:bg-red-700"
              >
                Logout
              </button>

            </div>

          </div>

        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">

          <div className="rounded-4xl bg-white p-6 shadow-lg">

            <p className="text-sm font-bold text-stone-500">
              Total Products
            </p>

            <h2 className="mt-2 text-4xl font-black text-green-950">
              {isLoading
                ? "..."
                : products.length}
            </h2>

            <p className="mt-2 text-sm text-stone-600">
              Live products from database
            </p>

          </div>

          <div className="rounded-4xl bg-white p-6 shadow-lg">

            <p className="text-sm font-bold text-stone-500">
              Admin Status
            </p>

            <h2 className="mt-2 text-4xl font-black text-green-950">
              Active
            </h2>

            <p className="mt-2 text-sm text-green-700">
              Product manager unlocked
            </p>

          </div>

          <div className="rounded-4xl bg-white p-6 shadow-lg">

            <p className="text-sm font-bold text-stone-500">
              Public Output
            </p>

            <h2 className="mt-2 text-4xl font-black text-green-950">
              /products
            </h2>

            <p className="mt-2 text-sm text-stone-600">
              Customer-facing product page
            </p>

          </div>

        </div>

        <div className="mt-10 rounded-4xl border border-green-100 bg-white/80 p-6 shadow-xl backdrop-blur">

          <ProductManager />

        </div>

      </div>

    </main>
  );
}