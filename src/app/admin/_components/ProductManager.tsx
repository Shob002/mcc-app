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

type CloudinaryResponse = {
  secure_url?: string;
  error?: {
    message?: string;
  };
};

export default function ProductManager() {
  const utils = api.useUtils();

  const { data: products = [], isLoading } = api.product.getAll.useQuery();

  const [form, setForm] = useState<ProductForm>(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setError("");
  };

  const createProduct = api.product.create.useMutation({
    onSuccess: async () => {
      await utils.product.getAll.invalidate();
      resetForm();
    },
  });

  const updateProduct = api.product.update.useMutation({
    onSuccess: async () => {
      await utils.product.getAll.invalidate();
      resetForm();
    },
  });

  const deleteProduct = api.product.delete.useMutation({
    onSuccess: async () => {
      await utils.product.getAll.invalidate();
    },
  });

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
      setError(
        "Cloudinary env missing. Add NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME and NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET in .env",
      );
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

      const result = (await response.json()) as CloudinaryResponse;

      if (!response.ok) {
        setError(
          result.error?.message ??
            "Cloudinary upload failed. Check unsigned upload preset.",
        );
        return;
      }

      if (!result.secure_url) {
        setError("Upload completed but image URL not received.");
        return;
      }

      updateField("image", result.secure_url);
    } catch {
      setError("Upload failed. Check internet or Cloudinary settings.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const submit = () => {
    setError("");

    if (!form.name.trim()) return setError("Product name required");
    if (!form.category.trim()) return setError("Category required");
    if (!form.description.trim()) return setError("Description required");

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

  const isSubmitting = createProduct.isPending || updateProduct.isPending;

  return (
    <section className="grid gap-10 lg:grid-cols-[430px_1fr]">
      <div className="rounded-4xl border border-green-100 bg-white p-6 shadow-xl">
        <p className="text-xs font-black uppercase tracking-[0.25em] text-green-700">
          Product Form
        </p>

        <h2 className="mt-2 text-3xl font-black text-green-950">
          {editingId ? "Edit Product" : "Add Product"}
        </h2>

        <div className="mt-6 space-y-4">
          <input
            placeholder="Product Name"
            value={form.name}
            onChange={(e) => updateField("name", e.target.value)}
            className="w-full rounded-2xl border px-4 py-3"
          />

          <input
            placeholder="Category"
            value={form.category}
            onChange={(e) => updateField("category", e.target.value)}
            className="w-full rounded-2xl border px-4 py-3"
          />

          <input
            placeholder="Price"
            value={form.price}
            onChange={(e) => updateField("price", e.target.value)}
            className="w-full rounded-2xl border px-4 py-3"
          />

          <label className="block rounded-2xl border-2 border-dashed border-green-300 bg-green-50 p-5 text-center">
            <p className="font-black text-green-950">
              {uploading ? "Uploading..." : "Upload Product Image"}
            </p>

            <input
              type="file"
              accept="image/*"
              onChange={uploadImage}
              disabled={uploading}
              className="mt-4"
            />
          </label>

          <input
            placeholder="Or paste image URL"
            value={form.image}
            onChange={(e) => updateField("image", e.target.value)}
            className="w-full rounded-2xl border px-4 py-3"
          />

          {form.image && (
            <div className="relative h-52 overflow-hidden rounded-2xl border bg-white">
              <Image
                src={form.image}
                alt="Product preview"
                fill
                className="object-contain p-4"
              />
            </div>
          )}

          <textarea
            rows={5}
            placeholder="Description"
            value={form.description}
            onChange={(e) => updateField("description", e.target.value)}
            className="w-full rounded-2xl border px-4 py-3"
          />

          {error && (
            <div className="rounded-xl bg-red-50 p-3 text-sm font-bold text-red-700">
              {error}
            </div>
          )}

          <button
            onClick={submit}
            disabled={isSubmitting || uploading}
            className="w-full rounded-2xl bg-green-900 py-3 font-black text-white disabled:opacity-60"
          >
            {isSubmitting
              ? "Saving..."
              : editingId
                ? "Update Product"
                : "Add Product"}
          </button>

          <button
            onClick={resetForm}
            className="w-full rounded-2xl border border-green-900 py-3 font-black text-green-900"
          >
            Clear Form
          </button>
        </div>
      </div>

      <div>
        {isLoading ? (
          <div>Loading...</div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {products.map((product) => (
              <article
                key={product.id}
                className="rounded-4xl border bg-white p-4 shadow"
              >
                <div className="relative h-48">
                  <Image
                    src={product.image || "/placeholder.png"}
                    alt={product.name}
                    fill
                    className="object-contain"
                  />
                </div>

                <h3 className="mt-4 text-xl font-black">{product.name}</h3>

                <p>{product.description}</p>

                <div className="mt-4 flex gap-2">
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
                    }}
                    className="flex-1 rounded-xl bg-blue-600 py-2 text-white"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => {
                      deleteProduct.mutate({
                        id: product.id,
                      });
                    }}
                    className="flex-1 rounded-xl bg-red-600 py-2 text-white"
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