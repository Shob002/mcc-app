"use client";

import Image from "next/image";
import { useState } from "react";
import { api } from "~/trpc/react";

const emptyForm = {
  name: "",
  category: "",
  price: "",
  image: "",
  description: "",
};

type ProductForm = typeof emptyForm;

export default function ProductManager() {
  const utils = api.useUtils();

  const { data: products = [], isLoading } = api.product.getAll.useQuery();

  const [form, setForm] = useState<ProductForm>(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);

  const createProduct = api.product.create.useMutation({
    onSuccess: async () => {
      await utils.product.getAll.invalidate();
      setForm(emptyForm);
      setEditingId(null);
      setError("");
    },
  });

  const updateProduct = api.product.update.useMutation({
    onSuccess: async () => {
      await utils.product.getAll.invalidate();
      setForm(emptyForm);
      setEditingId(null);
      setError("");
    },
  });

  const deleteProduct = api.product.delete.useMutation({
    onSuccess: async () => {
      await utils.product.getAll.invalidate();
    },
  });

  const isSubmitting = createProduct.isPending || updateProduct.isPending;

  const updateField = (field: keyof ProductForm, value: string) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const uploadImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
    const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

    if (!cloudName || !uploadPreset) {
      setError("Cloudinary environment variables are missing.");
      return;
    }

    setUploading(true);
    setError("");

    const data = new FormData();
    data.append("file", file);
    data.append("upload_preset", uploadPreset);

    try {
      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
        {
          method: "POST",
          body: data,
        },
      );

      if (!response.ok) {
        setError("Image upload failed. Check Cloudinary preset.");
        return;
      }

      const result = (await response.json()) as {
        secure_url?: string;
      };

      if (!result.secure_url) {
        setError("Image upload failed. No image URL received.");
        return;
      }

      setForm((prev) => ({
        ...prev,
        image: result.secure_url ?? "",
      }));
    } catch {
      setError("Image upload failed. Please try again.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setError("");
  };

  const submit = () => {
    setError("");

    if (!form.name.trim()) {
      setError("Product name is required.");
      return;
    }

    if (!form.category.trim()) {
      setError("Category is required.");
      return;
    }

    if (!form.description.trim()) {
      setError("Description is required.");
      return;
    }

    const payload = {
      name: form.name.trim(),
      category: form.category.trim(),
      price: form.price.trim() || undefined,
      image: form.image.trim() || undefined,
      description: form.description.trim(),
    };

    if (editingId) {
      updateProduct.mutate({
        id: editingId,
        ...payload,
      });
    } else {
      createProduct.mutate(payload);
    }
  };

  return (
    <section className="grid gap-10 lg:grid-cols-[430px_1fr]">
      <div className="rounded-[2rem] border border-green-100 bg-white p-6 shadow-xl">
        <p className="text-xs font-black uppercase tracking-[0.25em] text-green-700">
          Product Form
        </p>

        <h2 className="mt-2 text-3xl font-black text-green-950">
          {editingId ? "Edit Product" : "Add Product"}
        </h2>

        <div className="mt-6 space-y-4">
          <input
            placeholder="Product name"
            value={form.name}
            onChange={(e) => updateField("name", e.target.value)}
            className="w-full rounded-2xl border px-4 py-3 outline-none focus:border-green-700"
          />

          <input
            placeholder="Category"
            value={form.category}
            onChange={(e) => updateField("category", e.target.value)}
            className="w-full rounded-2xl border px-4 py-3 outline-none focus:border-green-700"
          />

          <input
            placeholder="Price"
            value={form.price}
            onChange={(e) => updateField("price", e.target.value)}
            className="w-full rounded-2xl border px-4 py-3 outline-none focus:border-green-700"
          />

          <div className="rounded-[2rem] border-2 border-dashed border-green-300 bg-green-50 p-5">
            <label className="block cursor-pointer rounded-2xl bg-white p-5 text-center shadow-sm transition hover:bg-green-50">
              <p className="font-black text-green-950">
                {uploading ? "Uploading image..." : "Upload Product Image"}
              </p>

              <p className="mt-1 text-xs text-gray-500">
                Click here to upload JPG, PNG or WEBP
              </p>

              <input
                type="file"
                accept="image/*"
                onChange={uploadImage}
                disabled={uploading}
                className="hidden"
              />
            </label>

            <div className="mt-4">
              <input
                placeholder="Or paste image URL manually"
                value={form.image}
                onChange={(e) => updateField("image", e.target.value)}
                className="w-full rounded-2xl border bg-white px-4 py-3 text-sm outline-none focus:border-green-700"
              />
            </div>
          </div>

          {form.image && (
            <div className="relative h-[220px] overflow-hidden rounded-[2rem] border bg-white">
              <Image
                src={form.image}
                alt="Product preview"
                fill
                className="object-contain p-5"
              />

              <button
                type="button"
                onClick={() => updateField("image", "")}
                className="absolute right-3 top-3 rounded-full bg-red-600 px-3 py-1 text-xs font-black text-white"
              >
                Remove
              </button>
            </div>
          )}

          <textarea
            rows={5}
            placeholder="Description"
            value={form.description}
            onChange={(e) => updateField("description", e.target.value)}
            className="w-full rounded-2xl border px-4 py-3 outline-none focus:border-green-700"
          />

          {error && (
            <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-bold text-red-700">
              {error}
            </p>
          )}

          <button
            onClick={submit}
            disabled={isSubmitting || uploading}
            className="w-full rounded-2xl bg-green-900 px-5 py-3 font-black text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting
              ? "Saving..."
              : editingId
                ? "Update Product"
                : "Add Product"}
          </button>

          <button
            onClick={resetForm}
            className="w-full rounded-2xl border border-green-900 px-5 py-3 font-black text-green-900 transition hover:bg-green-50"
          >
            {editingId ? "Cancel Edit" : "Clear Form"}
          </button>
        </div>
      </div>

      <div>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.25em] text-green-700">
              Live Database
            </p>

            <h2 className="mt-1 text-3xl font-black text-green-950">
              Product List
            </h2>
          </div>

          <p className="rounded-full bg-[#6b3f1d] px-5 py-2 text-sm font-black text-white">
            {products.length} Products
          </p>
        </div>

        {isLoading ? (
          <div className="rounded-[2rem] bg-white p-10 text-center shadow">
            <p className="font-bold text-gray-500">Loading products...</p>
          </div>
        ) : products.length === 0 ? (
          <div className="rounded-[2rem] bg-white p-10 text-center shadow">
            <h3 className="text-2xl font-black text-green-950">
              No products available
            </h3>

            <p className="mt-2 text-gray-500">
              Add your first product using the form.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {products.map((product) => (
              <article
                key={product.id}
                className="rounded-[2rem] border border-green-100 bg-white p-4 shadow-lg transition hover:-translate-y-1 hover:shadow-2xl"
              >
                <div className="relative h-48 overflow-hidden rounded-3xl bg-green-50">
                  <Image
                    src={product.image ?? "/placeholder.png"}
                    alt={product.name}
                    fill
                    className="object-contain p-4"
                  />
                </div>

                <div className="mt-4">
                  <p className="text-xs font-black uppercase tracking-wide text-green-700">
                    {product.category}
                  </p>

                  <h3 className="mt-1 text-xl font-black text-green-950">
                    {product.name}
                  </h3>

                  {product.price && (
                    <p className="mt-1 font-black text-[#6b3f1d]">
                      ₹{product.price}
                    </p>
                  )}

                  <p className="mt-2 line-clamp-3 text-sm leading-6 text-gray-600">
                    {product.description}
                  </p>
                </div>

                <div className="mt-5 flex gap-2">
                  <button
                    onClick={() => {
                      setEditingId(product.id);
                      setForm({
                        name: product.name,
                        category: product.category,
                        price: product.price ?? "",
                        image: product.image ?? "",
                        description: product.description,
                      });
                      setError("");
                    }}
                    className="flex-1 rounded-xl bg-blue-600 px-4 py-2 text-sm font-black text-white transition hover:bg-blue-700"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => {
                      const confirmed = window.confirm(
                        `Delete ${product.name}?`,
                      );

                      if (confirmed) {
                        deleteProduct.mutate({
                          id: product.id,
                        });
                      }
                    }}
                    disabled={deleteProduct.isPending}
                    className="flex-1 rounded-xl bg-red-600 px-4 py-2 text-sm font-black text-white transition hover:bg-red-700 disabled:opacity-60"
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}