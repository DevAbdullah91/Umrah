"use client";

import { useState } from "react";
import Link from "next/link";

const SERVICES = [
  {
    title: "Saudi Attestation",
    image: "/images/6661c7790929f9f7.png",
    fallback: "/images/924c037b3c56ae31.png",
  },
  {
    title: "Turkey",
    image: "/images/b0f262130dd76c78.png",
  },
  {
    title: "Sri Lanka",
    image: "/images/c9a699600725b52a.png",
  },
  {
    title: "Maldives",
    image: "/images/1c5c9ebb559216f1.png",
  },
  {
    title: "Vietnam",
    image: "/images/f7c3f240d80d9de6.png",
  },
];

export default function OverseasEmploymentSection() {
  const [startIndex, setStartIndex] = useState(0);
  const maxStart = Math.max(0, SERVICES.length - 3);

  const prev = () => setStartIndex((i) => Math.max(0, i - 1));
  const next = () => setStartIndex((i) => Math.min(maxStart, i + 1));

  return (
    <section className="relative w-full pt-[120px] pb-[60px] overflow-hidden">
      <img
        src="/images/a78ea5d5e41fc9b2.png"
        alt=""
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      />

      <div className="relative max-w-[1280px] mx-auto px-[24px] lg:px-[82px]">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-[24px]">
          <div className="max-w-[705px]">
            <h2 className="font-['Rubik',sans-serif] font-semibold text-[38px] leading-[45.6px] text-[#100c08]">
              Overseas Employment Services
            </h2>
            <p className="font-['Jost',sans-serif] font-bold text-[17px] leading-[30.6px] tracking-[0.51px] text-[#787878] pt-[15px]">
              Overseas Employment Services facilitate the recruitment of skilled
              professionals for international job placements, ensuring compliance
              with global employment standards. They provide comprehensive
              support, including visa processing, cultural orientation, and
              relocation assistance, helping employers find the right talent and
              candidates secure rewarding opportunities abroad.
            </p>
          </div>

          {/* Prev / Next Arrows */}
          <div className="flex items-center gap-[50px] shrink-0">
            <button
              type="button"
              onClick={prev}
              disabled={startIndex === 0}
              aria-label="Previous slide"
              className={`w-[43px] h-[30px] flex items-center justify-center transition-opacity cursor-pointer ${
                startIndex === 0 ? "opacity-20 cursor-not-allowed" : "opacity-100"
              }`}
            >
              <img
                src="/images/ffd99eee9b986de7.svg"
                alt="Previous"
                className="w-[43px] h-[20px]"
              />
            </button>
            <button
              type="button"
              onClick={next}
              disabled={startIndex >= maxStart}
              aria-label="Next slide"
              className={`w-[43px] h-[30px] flex items-center justify-center transition-opacity cursor-pointer ${
                startIndex >= maxStart
                  ? "opacity-20 cursor-not-allowed"
                  : "opacity-100"
              }`}
            >
              <img
                src="/images/680f940e5267457d.svg"
                alt="Next"
                className="w-[43px] h-[20px]"
              />
            </button>
          </div>
        </div>

        {/* Cards Carousel */}
        <div className="mt-[60px] overflow-hidden">
          <div
            className="flex gap-[15px] transition-transform duration-300 ease-out"
            style={{ transform: `translateX(-${startIndex * 377}px)` }}
          >
            {SERVICES.map((item) => (
              <Link
                key={item.title}
                href="/services"
                className="group relative shrink-0 w-[362px] h-[370px] rounded-[10px] overflow-hidden block"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                <div className="absolute inset-0 flex flex-col items-center justify-end pb-[25px] px-[20px]">
                  <h4 className="font-['Rubik',sans-serif] font-bold text-[30px] leading-[33px] text-white text-center capitalize">
                    {item.title}
                  </h4>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* View All Services CTA */}
        <div className="mt-[50px] flex justify-center">
          <Link
            href="/services"
            className="inline-flex items-center justify-center bg-[#0e3c8a] hover:bg-[#0b2f6d] transition-colors h-[48px] px-[34px] rounded-[5px] font-['Rubik',sans-serif] font-semibold text-[16px] leading-[16px] tracking-[0.48px] text-white capitalize"
          >
            View All Services
          </Link>
        </div>
      </div>
    </section>
  );
}
