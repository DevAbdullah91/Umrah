"use client";

import { useState } from "react";
import Link from "next/link";

const VISAS = [
  {
    id: "nepal",
    title:
      "Streamlined E-Visa Process with Added Peace of Mind and Reliable Support.",
    image: "/images/2d01b6cdfb536906.png",
    country: "Nepal",
    type: "Tourist",
    mode: "Electronic",
    maxStay: "30 Days",
    processing: "7-10 Working Day",
    validity: "60 Days",
    price: "$4,690",
    unit: "per person",
    btnColor: "bg-[#f4b400] hover:bg-[#e0a500]",
  },
  {
    id: "malaysia",
    title: "Malaysia E-Visa",
    image: "/images/5acd5777eedd91d5.png",
    country: "Malaysia",
    type: "Tourist",
    mode: "B2B Visa",
    maxStay: "30 Days",
    processing: "7-10 Working Day",
    validity: "60 Days",
    price: "$11,500",
    unit: "perperson",
    btnColor: "bg-[#f4b400] hover:bg-[#e0a500]",
  },
  {
    id: "turkey",
    title: "E-Visa For Grown-Ups With Devotee And Assurance",
    image: "/images/97b0102062bfbb31.png",
    country: "Turkey",
    type: "Tourist",
    mode: "Electronic",
    maxStay: "30 Days",
    processing: "7-10 Working Day",
    validity: "60 Days",
    price: "$4,800",
    unit: "per person",
    btnColor: "bg-[#0e3c8a] hover:bg-[#0b2f6d]",
  },
];

export default function VisaProcessingSection() {
  const [startIndex, setStartIndex] = useState(0);
  const maxStart = Math.max(0, VISAS.length - 2);

  return (
    <section className="w-full bg-white pt-[120px] pb-[40px]">
      <div className="max-w-[1280px] mx-auto px-[24px] lg:px-[82px]">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-[20px]">
          <div className="max-w-[705px]">
            <h2 className="font-['Rubik',sans-serif] font-semibold text-[38px] leading-[45.6px] text-[#100c08]">
              Visa Processing
            </h2>
            <p className="font-['Jost',sans-serif] font-bold text-[17px] leading-[30.6px] tracking-[0.51px] text-[#787878] pt-[15px]">
              Simplify your visa processing with Joyland Travel &amp; Tours. Our
              expert team navigates the paperwork, ensuring a smooth and
              hassle-free experience for your international adventures.
            </p>
          </div>

          <Link
            href="/visa"
            className="inline-flex items-center gap-[10px] shrink-0 group"
          >
            <span className="font-['Rubik',sans-serif] font-bold text-[18px] leading-[18px] text-[#0e3c8a] capitalize">
              View All Visa
            </span>
            <span className="size-[28px] rounded-full bg-white border border-[#00579f1a] flex items-center justify-center group-hover:translate-x-1 transition-transform">
              <img
                src="/images/44568858ff0c79dc.svg"
                alt=""
                className="w-[18px] h-[20px]"
              />
            </span>
          </Link>
        </div>
      </div>

      {/* Visa Cards */}
      <div className="max-w-[1280px] mx-auto px-[24px] lg:px-[12px] pt-[50px]">
        <div className="overflow-hidden">
          <div
            className="flex gap-[15px] transition-transform duration-300 ease-out"
            style={{ transform: `translateX(-${startIndex * 635}px)` }}
          >
            {VISAS.map((visa) => (
              <div
                key={visa.id}
                className="relative shrink-0 w-full md:w-[620px] min-h-[376px] border border-[#eeeeee] rounded-[5px] overflow-hidden flex flex-col sm:flex-row bg-white"
              >
                <img
                  src="/images/6dd3f180c98e5290.png"
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none opacity-40"
                />

                {/* Left Image */}
                <div className="relative w-full sm:w-[240px] h-[220px] sm:h-auto shrink-0">
                  <img
                    src={visa.image}
                    alt={visa.country}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Right Details */}
                <div className="relative flex-1 flex flex-col justify-between bg-white/85">
                  <div className="px-[20px] py-[28px]">
                    <h3 className="font-['Rubik',sans-serif] font-bold text-[20px] leading-[26px] text-[#100c08] capitalize">
                      {visa.title}
                    </h3>

                    <div className="grid grid-cols-2 gap-y-[12px] gap-x-[12px] pt-[20px] font-['Jost',sans-serif] font-bold text-[15px] leading-[24px]">
                      <p>
                        <span className="text-[#100c08]">Country : </span>
                        <span className="text-[#787878]">{visa.country}</span>
                      </p>
                      <p>
                        <span className="text-[#100c08]">Visa Type : </span>
                        <span className="text-[#787878]">{visa.type}</span>
                      </p>
                      <p>
                        <span className="text-[#100c08]">Visa Mode : </span>
                        <span className="text-[#787878]">{visa.mode}</span>
                      </p>
                      <p>
                        <span className="text-[#100c08]">Maximum Stays : </span>
                        <span className="text-[#787878]">{visa.maxStay}</span>
                      </p>
                      <p className="col-span-2">
                        <span className="text-[#100c08]">
                          Processing Time :{" "}
                        </span>
                        <span className="text-[#787878]">
                          {visa.processing}
                        </span>
                      </p>
                      <p className="col-span-2">
                        <span className="text-[#100c08]">Validity : </span>
                        <span className="text-[#787878]">{visa.validity}</span>
                      </p>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="border-t border-[#eeeeeecc] px-[20px] py-[15px] flex items-center justify-between gap-[12px]">
                    <div>
                      <p className="font-['Rubik',sans-serif] font-bold text-[13px] leading-[13px] tracking-[0.26px] text-[#100c08] capitalize">
                        Starting From :
                      </p>
                      <p className="font-['Rubik',sans-serif] font-extrabold text-[22px] leading-[24px] text-[#0a8170] mt-[4px]">
                        {visa.price}{" "}
                        <span className="font-bold text-[11px] text-[#100c08] tracking-[0.22px]">
                          {visa.unit}
                        </span>
                      </p>
                    </div>

                    <Link
                      href="/visa"
                      className={`inline-flex items-center justify-center gap-[6px] h-[38px] px-[20px] rounded-[5px] font-['Rubik',sans-serif] font-bold text-[14px] leading-[14px] text-white capitalize transition-colors ${visa.btnColor}`}
                    >
                      <span>Apply Now</span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Prev / Next Arrows */}
        <div className="flex items-center justify-center gap-[50px] pt-[50px]">
          <button
            type="button"
            onClick={() => setStartIndex((i) => Math.max(0, i - 1))}
            disabled={startIndex === 0}
            aria-label="Previous visa"
            className={`w-[43px] h-[30px] flex items-center justify-center cursor-pointer ${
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
            onClick={() => setStartIndex((i) => Math.min(maxStart, i + 1))}
            disabled={startIndex >= maxStart}
            aria-label="Next visa"
            className={`w-[43px] h-[30px] flex items-center justify-center cursor-pointer ${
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
    </section>
  );
}
