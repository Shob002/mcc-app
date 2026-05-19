"use client";

import Image from "next/image";
import { api } from "~/trpc/react";

export default function ProductsPage() {
  const {
    data: products = [],
    isLoading,
  } = api.product.getAll.useQuery();

  if (isLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f6f8f6]">
        <p className="text-lg font-bold text-green-900">
          Loading products...
        </p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f6f8f6] px-6 py-20">

      <div className="mx-auto max-w-7xl">

        <div className="mb-12 text-center">

          <p className="text-sm font-bold uppercase tracking-[0.25em] text-green-700">
            Master Crop Care
          </p>

          <h1 className="mt-3 text-4xl font-black text-green-950 md:text-6xl">
            Our Products
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Sustainable agri inputs, crop care solutions,
            pheromone traps, lures and field-ready products
            for modern farming.
          </p>

        </div>

        {products.length === 0 ? (

          <div className="rounded-3xl bg-white p-12 text-center shadow-lg">

            <h2 className="text-2xl font-black text-green-950">
              No products available
            </h2>

            <p className="mt-3 text-gray-500">
              Products added from admin dashboard
              will appear automatically.
            </p>

          </div>

        ) : (

          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">

            {products.map((product) => (

              <article
                key={product.id}
                className="group overflow-hidden rounded-4xl border border-green-100 bg-white shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
              >

                <div className="relative h-[260px] bg-gradient-to-br from-white to-green-50">

                  <Image
                    src={
                      product.image ||
                      "/placeholder.png"
                    }
                    alt={product.name}
                    fill
                    className="object-contain p-5 transition duration-300 group-hover:scale-105"
                  />

                </div>

                <div className="p-6">

                  <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-black uppercase tracking-wide text-green-800">
                    {product.category}
                  </span>

                  <h2 className="mt-4 text-xl font-black text-green-950">
                    {product.name}
                  </h2>

                  {product.price && (

                    <p className="mt-2 text-lg font-black text-[#6b3f1d]">
                      ₹{product.price}
                    </p>

                  )}

                  <p className="mt-3 line-clamp-4 text-sm leading-6 text-gray-600">
                    {product.description}
                  </p>

                </div>

              </article>

            ))}

          </div>

        )}

      </div>

    </main>
  );
}