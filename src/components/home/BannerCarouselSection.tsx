"use client";

import { useState } from "react";

const SLIDES = [
  "/images/93b2eba769080b6e.png",
  "/images/f50ed6b695492aee.png",
];

export default function BannerCarouselSection() {
  const [index, setIndex] = useState(0);

  return (
    <section className="w-full pt-[100px] pb-[20px] bg-white">
      <div className="max-w-[1280px] mx-auto px-[24px] lg:px-[30px] relative">
        {/* Prev / Next Buttons */}
        <button
          type="button"
          onClick={() => setIndex((i) => Math.max(0, i - 1))}
          disabled={index === 0}
          aria-label="Previous slide"
          className={`hidden md:flex items-center justify-center absolute left-[5px] top-1/2 -translate-y-1/2 z-10 size-[35px] rounded-full border border-[#0e3c8a] bg-white/90 transition-opacity cursor-pointer ${
            index === 0 ? "opacity-20 cursor-not-allowed" : "opacity-100"
          }`}
        >
          <img
            src="/images/2c6f0f481aeb02f5.svg"
            alt="Prev"
            className="w-[8px] h-[20px]"
          />
        </button>

        <button
          type="button"
          onClick={() => setIndex((i) => Math.min(SLIDES.length - 1, i + 1))}
          disabled={index === SLIDES.length - 1}
          aria-label="Next slide"
          className={`hidden md:flex items-center justify-center absolute right-[5px] top-1/2 -translate-y-1/2 z-10 size-[35px] rounded-full border border-[#0e3c8a] bg-white/90 transition-opacity cursor-pointer ${
            index === SLIDES.length - 1
              ? "opacity-20 cursor-not-allowed"
              : "opacity-100"
          }`}
        >
          <img
            src="/images/2833c4254f10cd9c.svg"
            alt="Next"
            className="w-[8px] h-[20px]"
          />
        </button>

        <div className="px-[12px]">
          <div className="relative h-[320px] sm:h-[420px] lg:h-[471.74px] w-full rounded-[10px] overflow-hidden bg-[#081a2e]">
            <img
              src={SLIDES[index]}
              alt="Featured Travel Banner"
              className="w-full h-full object-cover transition-all duration-300"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
