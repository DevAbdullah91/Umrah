"use client";

import { useState } from "react";
import Link from "next/link";

const FILTER_TABS = [
  { id: "tour", label: "Tour Package", icon: "/images/05d6f7810da96c49.svg" },
  { id: "hotel", label: "Hotel", icon: "/images/05e106f4c8e29f3e.svg" },
  { id: "transport", label: "Transports", icon: "/images/cad1518e6a2ea257.svg" },
];

const TOUR_PACKAGES = [
  {
    id: "hunza",
    popular: true,
    image: "/images/162fe95a52b1ea63.png",
    countries: ["Indonesia", "Thailand", "Singapore", "Vietnam"],
    duration: "13 Days / 12 Night",
    title: "HUNZA VALLEY, GILGIT, NAGAR & NARAN, KAGHAN VALLEY",
    highlights: [
      "Pattaya",
      "Coral Island Trip",
      "Singapore City Tour",
      "Ho Chi Minh City Tour",
      "Kuala Lumpur",
      "Genting Highlands",
    ],
    price: "$499,000",
    oldPrice: "$550,000",
  },
  {
    id: "swat",
    popular: true,
    image: "/images/162fe95a52b1ea63.png",
    countries: ["Indonesia", "Thailand", "Singapore", "Vietnam"],
    duration: "13 Days / 12 Night",
    title: "Swat Valley, Kalam, Malam Jabba, & Gabbin Jabba",
    highlights: [
      "Pattaya",
      "Coral Island Trip",
      "Singapore City Tour",
      "Ho Chi Minh City Tour",
      "Kuala Lumpur",
      "Genting Highlands",
    ],
    price: "$499,000",
    oldPrice: "$550,000",
  },
  {
    id: "naran",
    popular: true,
    image: "/images/162fe95a52b1ea63.png",
    countries: ["Indonesia", "Thailand", "Singapore", "Vietnam"],
    duration: "13 Days / 12 Night",
    title: "Naran Valley, Kaghan, Shogran Valley, Siri Paye & Murree",
    highlights: [
      "Pattaya",
      "Coral Island Trip",
      "Singapore City Tour",
      "Ho Chi Minh City Tour",
      "Kuala Lumpur",
      "Genting Highlands",
    ],
    price: "$499,000",
    oldPrice: "$550,000",
  },
  {
    id: "neelum",
    popular: true,
    image: "/images/162fe95a52b1ea63.png",
    countries: ["Indonesia", "Thailand", "Singapore", "Vietnam"],
    duration: "13 Days / 12 Night",
    title: "Neelum Valley, Kashmir, Keraan, Kutton, Shardha & Arang kel",
    highlights: [
      "Pattaya",
      "Coral Island Trip",
      "Singapore City Tour",
      "Ho Chi Minh City Tour",
      "Kuala Lumpur",
      "Genting Highlands",
    ],
    price: "$499,000",
    oldPrice: "$550,000",
  },
  {
    id: "turkey",
    popular: false,
    image: "/images/791f4685d98daaab.png",
    countries: ["Turkey"],
    duration: "8 Days / 7 Night",
    title: "Turkey All in One",
    highlights: ["Istanbul", "Cappadocia", "Pamukkale", "Antalya"],
    price: "$319,000",
    oldPrice: null,
  },
  {
    id: "srilanka",
    popular: false,
    image: "/images/6c69081db36a32a9.png",
    countries: ["Sri Lanka"],
    duration: "6 Days / 5 Night",
    title: "Best of Sri Lanka",
    highlights: ["Colombo", "Kandy", "Nuwara Eliya", "Bentota"],
    price: "$108,170",
    oldPrice: null,
  },
];

export default function UltimateTravelSection() {
  const [activeTab, setActiveTab] = useState("tour");

  return (
    <section className="relative w-full pt-[120px] pb-[60px] overflow-hidden">
      <img
        src="/images/a78ea5d5e41fc9b2.png"
        alt=""
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      />

      <div className="relative max-w-[1280px] mx-auto px-[24px] lg:px-[82px]">
        {/* Heading */}
        <div className="max-w-[705px] mx-auto text-center">
          <h2 className="font-['Rubik',sans-serif] font-semibold text-[38px] leading-[45.6px] text-[#100c08]">
            Ultimate Travel Experience
          </h2>
          <p className="font-['Jost',sans-serif] font-bold text-[17px] leading-[30.6px] tracking-[0.51px] text-[#787878] pt-[15px]">
            Discover the ultimate travel experience with Joyland Travel &amp;
            Tours. From breathtaking landscapes to cultural immersion, let us
            craft a journey that surpasses your wildest dreams.
          </p>

          {/* Tabs */}
          <div className="inline-flex flex-wrap items-center justify-center gap-[8px] mt-[24px]">
            {FILTER_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-[6px] px-[16px] py-[8px] rounded-[5px] font-['Rubik',sans-serif] font-bold text-[16px] leading-[16px] transition-colors cursor-pointer ${
                    isActive
                      ? "bg-white text-[#0e3c8a] shadow-sm"
                      : "bg-transparent text-[#100c08] hover:bg-white/60"
                  }`}
                >
                  <img
                    src={tab.icon}
                    alt=""
                    className="size-[22px] object-contain"
                  />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px] mt-[50px]">
          {TOUR_PACKAGES.map((pkg) => (
            <Link
              key={pkg.id}
              href="/tours"
              className="group bg-white border border-[#100c0814] rounded-[5px] overflow-hidden flex flex-col justify-between hover:shadow-lg transition-shadow"
            >
              <div>
                {/* Thumbnail */}
                <div className="p-[15px] pb-0">
                  <div className="relative h-[220px] w-full rounded-[5px] overflow-hidden">
                    <img
                      src={pkg.image}
                      alt={pkg.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {pkg.popular && (
                      <span className="absolute top-0 left-0 bg-[#f4b400] px-[14px] py-[9px] rounded-tl-[5px] font-['Rubik',sans-serif] font-bold text-[12px] leading-[12px] tracking-[0.3px] uppercase text-white shadow-[0_4px_4px_rgba(0,0,0,0.25)]">
                        Popular
                      </span>
                    )}
                  </div>
                </div>

                {/* Details */}
                <div className="p-[25px]">
                  <div className="flex items-start gap-[7px]">
                    <img
                      src="/images/a30ef4aa798eeca5.svg"
                      alt=""
                      className="w-[16px] h-[20px] shrink-0"
                    />
                    <div className="flex flex-wrap gap-x-[12px] gap-y-[4px] font-['Rubik',sans-serif] font-bold text-[13px] leading-[16px] tracking-[0.6px] uppercase text-[#0e3c8a]">
                      {pkg.countries.map((c) => (
                        <span key={c}>{c}</span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-[7px] mt-[12px]">
                    <img
                      src="/images/03bb427b68265968.svg"
                      alt=""
                      className="w-[16px] h-[20px] shrink-0"
                    />
                    <span className="font-['Rubik',sans-serif] font-bold text-[13px] leading-[13px] text-[#0e3c8a] capitalize">
                      {pkg.duration}
                    </span>
                  </div>

                  <h5 className="font-['Rubik',sans-serif] font-bold text-[20px] leading-[28px] text-[#100c08] capitalize pt-[15px]">
                    {pkg.title}
                  </h5>

                  <div className="pt-[15px] overflow-hidden">
                    <div className="flex items-center gap-[20px] overflow-hidden whitespace-nowrap">
                      {pkg.highlights.slice(0, 3).map((h) => (
                        <span
                          key={h}
                          className="font-['Rubik',sans-serif] font-bold text-[12px] leading-[16px] tracking-[0.6px] uppercase text-[#888888]"
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Price Footer */}
              <div className="border-t border-[#100c080f] px-[25px] py-[15px]">
                <p className="font-['Rubik',sans-serif] font-bold text-[14px] leading-[14px] tracking-[0.26px] text-[#100c08] capitalize">
                  Starting From:
                </p>
                <div className="flex items-baseline gap-[10px] mt-[6px]">
                  <span className="font-['Rubik',sans-serif] font-extrabold text-[22px] leading-[22px] tracking-[0.22px] text-[#0e3c8a]">
                    {pkg.price}
                  </span>
                  {pkg.oldPrice && (
                    <span className="font-['Rubik',sans-serif] font-bold text-[16px] leading-[16px] tracking-[0.22px] text-[#100c0880] line-through">
                      {pkg.oldPrice}
                    </span>
                  )}
                </div>
                <p className="font-['Rubik',sans-serif] font-bold text-[11px] leading-[16px] tracking-[0.22px] text-[#100c08] uppercase mt-[4px]">
                  TAXES INCL/PERS
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
