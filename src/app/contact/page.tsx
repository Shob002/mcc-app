"use client";

import Link from "next/link";
import { useState } from "react";

type FormState = {
  name: string;
  phone: string;
  message: string;
};

type SavedMessage = FormState & {
  id: string;
  createdAt: string;
  status: "New";
};

const initialForm: FormState = {
  name: "",
  phone: "",
  message: "",
};

const contactCards = [
  {
    label: "Phone",
    value: "+91 8147341645",
  },
  {
    label: "Phone",
    value: "+91 9310908084",
  },
  {
    label: "Email",
    value: "info@themasterbag.com",
  },
];

export default function ContactPage() {
  const [form, setForm] = useState<FormState>(initialForm);

  const [error, setError] = useState("");

  const [success, setSuccess] = useState("");

  const updateField = (
    field: keyof FormState,
    value: string,
  ) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));

    setError("");
    setSuccess("");
  };

  const validateForm = () => {
    const name = form.name.trim();

    const phone = form.phone.trim();

    const message = form.message.trim();

    if (name.length < 2)
      return "Please enter a valid name.";

    if (!/^[6-9]\d{9}$/.test(phone)) {
      return "Please enter valid 10-digit mobile number.";
    }

    if (message.length < 10) {
      return "Message should be minimum 10 characters.";
    }

    return "";
  };

  const submit = () => {
    const validationError = validateForm();

    if (validationError) {
      setError(validationError);
      return;
    }

    const saved = localStorage.getItem(
      "messages",
    );

    const messages = saved
      ? (JSON.parse(saved) as SavedMessage[])
      : [];

    const newMessage: SavedMessage = {
      id: crypto.randomUUID(),
      name: form.name.trim(),
      phone: form.phone.trim(),
      message: form.message.trim(),
      createdAt: new Date().toISOString(),
      status: "New",
    };

    localStorage.setItem(
      "messages",
      JSON.stringify([
        newMessage,
        ...messages,
      ]),
    );

    setForm(initialForm);

    setSuccess(
      "Your message has been sent successfully.",
    );
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#f4ead8]">

      <section className="relative px-6 py-24">

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_10%,#2f6b2f25,transparent_35%),radial-gradient(circle_at_90%_20%,#6b3f1d25,transparent_35%)]" />

        <div className="relative mx-auto max-w-7xl">

          <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">

            {/* LEFT SIDE */}

            <div>

              <p className="text-xs font-black uppercase tracking-[0.35em] text-[#6b3f1d]">
                CONTACT MASTER CROP CARE
              </p>

              <h1 className="mt-6 text-6xl font-black leading-[0.95] tracking-[-0.06em] text-green-950 md:text-8xl">
                Let's Build
                <br />
                Better Farming.
              </h1>

              <p className="mt-7 max-w-xl text-lg leading-8 text-stone-700">
                Connect with our team for
                pheromone lures, trap systems,
                agri-inputs, crop solutions,
                dealership and business
                opportunities.
              </p>

              <div className="mt-10 grid gap-4">

                {contactCards.map((item) => (

                  <div
                    key={item.value}
                    className="rounded-[2rem] bg-white p-5 shadow-lg"
                  >
                    <p className="text-xs font-black uppercase tracking-[0.25em] text-[#6b3f1d]">
                      {item.label}
                    </p>

                    <p className="mt-2 text-xl font-black text-green-950">
                      {item.value}
                    </p>

                  </div>

                ))}

              </div>

              <div className="mt-6 rounded-[2rem] bg-green-950 p-8 text-white shadow-2xl">

                <p className="text-xs font-black uppercase tracking-[0.25em] text-[#d8c09a]">
                  OFFICE DETAILS
                </p>

                <div className="mt-5 space-y-6">

                  <div>

                    <h3 className="font-black text-white">
                      Registered Office
                    </h3>

                    <p className="mt-2 leading-7 text-green-100">
                      #108, Shabari Nagar,
                      Haveri - 581115,
                      Karnataka, India
                    </p>

                  </div>

                  <div>

                    <h3 className="font-black text-white">
                      Production Unit & Office
                    </h3>

                    <p className="mt-2 leading-7 text-green-100">
                      1st Floor,
                      Shanthi Nagar,
                      Service Road,
                      NH-04,
                      Antharasanahalli,
                      Tumkur - 572106,
                      Karnataka,
                      India
                    </p>

                  </div>

                </div>

              </div>

            </div>

            {/* FORM */}

            <div className="rounded-[3rem] bg-white p-8 shadow-2xl">

              <p className="text-xs font-black uppercase tracking-[0.35em] text-[#6b3f1d]">
                ENQUIRY FORM
              </p>

              <h2 className="mt-4 text-4xl font-black text-green-950">
                Send Your Requirement
              </h2>

              <div className="mt-8 space-y-5">

                <input
                  placeholder="Full Name"
                  value={form.name}
                  onChange={(e)=>
                    updateField(
                      "name",
                      e.target.value,
                    )
                  }
                  className="w-full rounded-2xl border bg-[#faf7f1] px-5 py-4 outline-none focus:border-green-800"
                />

                <input
                  placeholder="Phone Number"
                  value={form.phone}
                  onChange={(e)=>
                    updateField(
                      "phone",
                      e.target.value.replace(
                        /\D/g,
                        "",
                      ),
                    )
                  }
                  maxLength={10}
                  className="w-full rounded-2xl border bg-[#faf7f1] px-5 py-4 outline-none focus:border-green-800"
                />

                <textarea
                  rows={6}
                  placeholder="Tell us your requirement..."
                  value={form.message}
                  onChange={(e)=>
                    updateField(
                      "message",
                      e.target.value,
                    )
                  }
                  className="w-full rounded-2xl border bg-[#faf7f1] px-5 py-4 outline-none focus:border-green-800"
                />

                {error && (

                  <div className="rounded-xl bg-red-50 p-4 text-sm font-bold text-red-700">
                    {error}
                  </div>

                )}

                {success && (

                  <div className="rounded-xl bg-green-50 p-4 text-sm font-bold text-green-700">
                    {success}
                  </div>

                )}

                <button
                  onClick={submit}
                  className="w-full rounded-full bg-green-950 py-4 font-black text-white transition hover:bg-[#6b3f1d]"
                >
                  Send Message
                </button>

                <Link
                  href="/products"
                  className="block text-center text-sm font-black text-[#6b3f1d]"
                >
                  Explore Products →
                </Link>

              </div>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}