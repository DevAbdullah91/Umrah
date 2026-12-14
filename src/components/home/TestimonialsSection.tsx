"use client";

import { useState } from "react";

const TESTIMONIALS = [
  {
    title: "Umrah Experience",
    quote:
      '"Absolutely fantastic experience with Joyland Travel & Tours! Their attention to detail, personalized service, and expert guidance made our trip unforgettable. Highly recommended!"',
    author: "Mustafa Ishrat",
    role: "Business Development Manager",
  },
  {
    title: "Domestic Tour",
    quote:
      '"A big thank you to Joyland Travel & Tours for an incredible journey! Their expertise, flexibility, and personalized approach made our trip truly unforgettable. We appreciated their attention to detail and commitment to creating magical experiences."',
    author: "Muhammad Fasih Paracha",
    role: "Student",
  },
  {
    title: "Memorable Journey With Joyland Travel & Tours",
    quote:
      '"An incredible adventure thanks to Joyland Travel & Tours! Their professionalism, reliability, and dedication to customer satisfaction made our trip stress-free and truly memorable. A must for anyone planning their next adventure!"',
    author: "Hammad Adenwala",
    role: "",
  },
  {
    title: "Market Competitive Rates",
    quote:
      "I tried their services for the first time and was catered by Mr. Umair. They were very professional and humble and comparatively offering the best rates in the market. Their staff was well organized and informative. Highly recommended!",
    author: "Mir S. H. Jan",
    role: "",
  },
];

export default function TestimonialsSection() {
  const [startIndex, setStartIndex] = useState(0);
  const maxStart = Math.max(0, TESTIMONIALS.length - 3);

  return (
    <section className="relative w-full mt-[120px] py-[90px] bg-[#081a2e] overflow-hidden">
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[#081a2e]" />
        <img
          src="/images/eaaf5d815691dd9e.png"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative max-w-[1280px] mx-auto px-[20px]">
        {/* Heading */}
        <div className="max-w-[705px] mx-auto text-center">
          <h2 className="font-['Rubik',sans-serif] font-semibold text-[38px] leading-[45.6px] text-white">
            Travelers Say About Us
          </h2>
          <p className="font-['Jost',sans-serif] font-bold text-[17px] leading-[30.6px] tracking-[0.51px] text-white pt-[15px]">
            Discover what travelers are saying about their experiences with
            Joyland Travel &amp; Tours. Read testimonials that highlight our
            commitment to exceptional service and unforgettable journeys.
          </p>
        </div>

        {/* Cards Carousel */}
        <div className="mt-[50px] overflow-hidden">
          <div
            className="flex gap-[15px] transition-transform duration-300 ease-out"
            style={{ transform: `translateX(-${startIndex * 418}px)` }}
          >
            {TESTIMONIALS.map((t) => (
              <div
                key={t.author}
                className="relative shrink-0 w-full md:w-[403px] min-h-[340px] rounded-[20px] border border-[#2222221a] px-[20px] py-[30px] flex flex-col items-center justify-between text-center overflow-hidden bg-[#2d3330]"
              >
                <img
                  src="/images/4515c5e8f808db74.png"
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                />
                <div className="relative z-10 flex flex-col items-center">
                  {/* 5 Stars */}
                  <div className="flex items-center gap-[5px]">
                    {[0, 1, 2, 3, 4].map((s) => (
                      <span
                        key={s}
                        className="text-[#f4b400] text-[16px] leading-none"
                      >
                        ★
                      </span>
                    ))}
                  </div>
                  <h4 className="font-['Rubik',sans-serif] font-semibold text-[20px] leading-[24px] tracking-[0.75px] text-white pt-[15px]">
                    {t.title}
                  </h4>
                  <p className="font-['Rubik',sans-serif] font-bold text-[15px] leading-[28.5px] tracking-[0.51px] text-white/50 pt-[15px]">
                    {t.quote}
                  </p>
                </div>

                <div className="relative z-10 pt-[25px]">
                  <h5 className="font-['Rubik',sans-serif] font-semibold text-[20px] leading-[20px] text-white">
                    {t.author}
                  </h5>
                  {t.role && (
                    <p className="font-['Rubik',sans-serif] font-bold text-[13px] leading-[16px] tracking-[0.26px] text-white/50 pt-[6px]">
                      {t.role}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Prev / Next */}
        <div className="flex items-center justify-between px-[42px] pt-[50px]">
          <button
            type="button"
            onClick={() => setStartIndex((i) => Math.max(0, i - 1))}
            disabled={startIndex === 0}
            aria-label="Previous testimonial"
            className={`w-[43px] h-[30px] flex items-center justify-center cursor-pointer ${
              startIndex === 0 ? "opacity-20 cursor-not-allowed" : "opacity-100"
            }`}
          >
            <img
              src="/images/fd77c573612070bc.svg"
              alt="Previous"
              className="w-[43px] h-[20px]"
            />
          </button>
          <button
            type="button"
            onClick={() => setStartIndex((i) => Math.min(maxStart, i + 1))}
            disabled={startIndex >= maxStart}
            aria-label="Next testimonial"
            className={`w-[43px] h-[30px] flex items-center justify-center cursor-pointer ${
              startIndex >= maxStart
                ? "opacity-20 cursor-not-allowed"
                : "opacity-100"
            }`}
          >
            <img
              src="/images/2983d0752c5affe2.svg"
              alt="Next"
              className="w-[43px] h-[20px]"
            />
          </button>
        </div>
      </div>
    </section>
  );
}
