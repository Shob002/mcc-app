"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function LogoIntro() {
  const [visible, setVisible] = useState(false);
  const [show, setShow] = useState(true);

  useEffect(() => {
    const played = sessionStorage.getItem("mcc-intro-played");

    if (played) {
      setShow(false);
      return;
    }

    sessionStorage.setItem("mcc-intro-played", "true");

    const startTimer = setTimeout(() => {
      setVisible(true);
    }, 150);

    const hideTimer = setTimeout(() => {
      setVisible(false);
    }, 4200);

    const removeTimer = setTimeout(() => {
      setShow(false);
    }, 5400);

    return () => {
      clearTimeout(startTimer);
      clearTimeout(hideTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (!show) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-[#102D20] transition-opacity duration-1000 ease-in-out ${
        visible ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <div className="flex flex-col items-center text-center">
        <div
          className={`relative h-28 w-64 transition-all duration-[1800ms] ease-out sm:h-36 sm:w-80 ${
            visible
              ? "scale-100 opacity-100 blur-0"
              : "scale-90 opacity-0 blur-sm"
          }`}
        >
          <Image
            src="/brand.png"
            alt="Master Crop Care Logo"
            fill
            priority
            sizes="320px"
            className="object-contain"
          />
        </div>

        <h1
          style={{ transitionDelay: "500ms" }}
          className={`mt-7 text-2xl font-extrabold tracking-[0.18em] text-white transition-all duration-1000 ease-out sm:text-3xl ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-5 opacity-0"
          }`}
        >
          MASTER CROP CARE
        </h1>

        <p
          style={{ transitionDelay: "800ms" }}
          className={`mt-3 text-xs font-semibold tracking-[0.35em] text-[#B6D957] transition-all duration-1000 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-4 opacity-0"
          }`}
        >
          LLP
        </p>

        <div
          style={{ transitionDelay: "1100ms" }}
          className={`mt-7 h-0.5 bg-[#B6D957] transition-all duration-1000 ${
            visible ? "w-20 opacity-100" : "w-0 opacity-0"
          }`}
        />

        <p
          style={{ transitionDelay: "1300ms" }}
          className={`mt-5 text-[10px] tracking-[0.25em] text-white/65 transition-all duration-1000 sm:text-xs ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-4 opacity-0"
          }`}
        >
          SUPREME CROP CARE SOLUTIONS
        </p>

        <p
          style={{ transitionDelay: "1600ms" }}
          className={`mt-2 text-[10px] tracking-[0.25em] text-[#B6D957] transition-all duration-1000 ${
            visible
              ? "translate-y-0 opacity-100"
              : "translate-y-4 opacity-0"
          }`}
        >
          POWERED BY INNOVATION
        </p>
      </div>
    </div>
  );
}