"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const login = () => {
    setError("");

    if (!username || !password) {
      setError("Username and password are required");
      return;
    }

    const adminUsername =
      process.env.NEXT_PUBLIC_ADMIN_USERNAME;

    const adminPassword =
      process.env.NEXT_PUBLIC_ADMIN_PASSWORD;

    if (
      username === adminUsername &&
      password === adminPassword
    ) {
      localStorage.setItem("admin", "true");
      router.push("/admin");
      return;
    }

    setError("Invalid credentials");
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#102015] px-6">
      <div className="w-full max-w-md rounded-[2rem] bg-white p-8 shadow-2xl">

        <p className="font-black uppercase tracking-[0.3em] text-green-700">
          MASTER CROP CARE
        </p>

        <h1 className="mt-3 text-3xl font-black text-green-950">
          Admin Login
        </h1>

        <div className="mt-8 space-y-4">

          <input
            placeholder="Username"
            value={username}
            onChange={(e)=>setUsername(e.target.value)}
            className="w-full rounded-2xl border p-4 outline-none focus:border-green-700"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            className="w-full rounded-2xl border p-4 outline-none focus:border-green-700"
          />

          {error && (
            <p className="rounded-xl bg-red-100 p-3 text-sm font-bold text-red-700">
              {error}
            </p>
          )}

          <button
            onClick={login}
            className="w-full rounded-2xl bg-green-900 p-4 font-black text-white transition hover:bg-green-800"
          >
            Login
          </button>

        </div>

      </div>
    </main>
  );
}