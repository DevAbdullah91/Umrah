"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const TABS = [
  { id: "tour", label: "Tour", icon: "/images/f1941794216c0e9e.svg" },
  { id: "hotel", label: "Hotel", icon: "/images/191b869f788cf91b.svg" },
  { id: "visa", label: "Visa", icon: "/images/6639abbd62f859e9.svg" },
  { id: "transport", label: "Transport", icon: "/images/d658ad1318a9114d.svg" },
];

export default function HeroSection() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("tour");
  const [destination, setDestination] = useState("");
  const [tourType, setTourType] = useState("");
  const [month, setMonth] = useState("");
  const [duration, setDuration] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const target = activeTab === "visa" ? "/visa" : "/tours";
    const params = new URLSearchParams();
    if (destination) params.set("destination", destination);
    if (tourType) params.set("type", tourType);
    if (month) params.set("month", month);
    if (duration) params.set("duration", duration);
    const qs = params.toString();
    router.push(qs ? `${target}?${qs}` : target);
  };

  return (
    <section className="relative w-full overflow-hidden bg-[#ece4d7]">
      {/* Background texture */}
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[#ece4d7]" />
        <img
          src="/images/97d6fbdffa0a5e49.png"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative max-w-[1280px] mx-auto px-[15px] py-[20px] min-h-[751px] flex flex-col lg:flex-row items-center justify-between">
        {/* Left Column */}
        <div className="relative w-full lg:w-[742px] px-[15px] py-[20px] z-10">
          <div className="pl-[15px] lg:pl-[30px] max-w-[708px]">
            <h1 className="font-['Rubik',sans-serif] font-extrabold text-[38px] sm:text-[48px] lg:text-[55px] leading-[1.2] text-[#100c08]">
              Lets Travel And Explore Destination.
            </h1>
            <p className="font-['Jost',sans-serif] font-bold text-[16px] leading-[28.8px] tracking-[0.48px] text-[#787878] capitalize pt-[20px]">
              Life Is Unpredictable, And We Understand That Plans Might Change.
              Enjoy Flexible Booking Options, So You Can Reschedule Or Modify
              Your Trip With Ease.
            </p>
          </div>

          {/* Search Widget */}
          <div className="pt-[50px] pb-[30px]">
            {/* Tab List */}
            <div className="pl-[15px] lg:pl-[30px] relative z-10">
              <div className="inline-flex bg-[#ece4d7] border border-[#100c0826] rounded-[10px] overflow-hidden">
                {TABS.map((tab, idx) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center justify-center gap-[6px] px-[18px] py-[11px] font-['Rubik',sans-serif] font-bold text-[15px] leading-[15px] transition-colors cursor-pointer ${
                        idx > 0 ? "border-l border-[#dce6ef]" : ""
                      } ${
                        isActive
                          ? "bg-[#0e3c8a] text-white"
                          : "bg-transparent text-[#100c08] hover:bg-black/5"
                      }`}
                    >
                      <img
                        src={tab.icon}
                        alt=""
                        className={`size-[21px] object-contain ${
                          isActive ? "brightness-0 invert" : ""
                        }`}
                      />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Search Panel */}
            <form
              onSubmit={handleSearch}
              className="mt-[-20px] bg-white/70 backdrop-blur-sm border border-[#100c0826] rounded-[20px] pt-[35px] pb-[25px] px-[16px] flex flex-wrap lg:flex-nowrap items-center gap-[10px]"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[12px] flex-1 w-full">
                {/* Destination */}
                <label className="flex items-center gap-[10px] border border-[#100c0826] bg-white/80 rounded-[10px] px-[10px] py-[10px] cursor-text">
                  <img
                    src="/images/656926953b54029a.svg"
                    alt=""
                    className="size-[27px] shrink-0"
                  />
                  <div className="flex flex-col min-w-0 flex-1">
                    <span className="font-['Rubik',sans-serif] font-bold text-[12px] leading-[12px] text-[#6a6a6a]">
                      Destination
                    </span>
                    <input
                      type="text"
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      placeholder="Select Destination"
                      className="mt-[4px] bg-transparent font-['Rubik',sans-serif] font-bold text-[13px] leading-[16px] text-[#100c08] placeholder:text-[#100c08] focus:outline-none w-full"
                    />
                  </div>
                </label>

                {/* Tour Type */}
                <label className="flex items-center gap-[10px] border border-[#100c0826] bg-white/80 rounded-[10px] px-[10px] py-[10px] cursor-text">
                  <img
                    src="/images/82894814cf721ed6.svg"
                    alt=""
                    className="size-[27px] shrink-0"
                  />
                  <div className="flex flex-col min-w-0 flex-1">
                    <span className="font-['Rubik',sans-serif] font-bold text-[12px] leading-[12px] text-[#6a6a6a]">
                      Tour Type
                    </span>
                    <input
                      type="text"
                      value={tourType}
                      onChange={(e) => setTourType(e.target.value)}
                      placeholder="Select Tour Type"
                      className="mt-[4px] bg-transparent font-['Rubik',sans-serif] font-bold text-[13px] leading-[16px] text-[#100c08] placeholder:text-[#100c08] focus:outline-none w-full"
                    />
                  </div>
                </label>

                {/* When */}
                <label className="flex items-center gap-[10px] border border-[#100c0826] bg-white/80 rounded-[10px] px-[10px] py-[10px] cursor-text">
                  <img
                    src="/images/9a5c5d66c77a463e.svg"
                    alt=""
                    className="size-[27px] shrink-0"
                  />
                  <div className="flex flex-col min-w-0 flex-1">
                    <span className="font-['Rubik',sans-serif] font-bold text-[12px] leading-[12px] text-[#6a6a6a]">
                      When
                    </span>
                    <input
                      type="text"
                      value={month}
                      onChange={(e) => setMonth(e.target.value)}
                      placeholder="Month"
                      className="mt-[4px] bg-transparent font-['Rubik',sans-serif] font-bold text-[13px] leading-[16px] text-[#100c08] placeholder:text-[#100c08] focus:outline-none w-full"
                    />
                  </div>
                </label>

                {/* Tour Duration */}
                <label className="flex items-center gap-[10px] border border-[#100c0826] bg-white/80 rounded-[10px] px-[10px] py-[10px] cursor-text">
                  <img
                    src="/images/82894814cf721ed6.svg"
                    alt=""
                    className="size-[27px] shrink-0"
                  />
                  <div className="flex flex-col min-w-0 flex-1">
                    <span className="font-['Rubik',sans-serif] font-bold text-[12px] leading-[12px] text-[#6a6a6a]">
                      Tour Duration
                    </span>
                    <input
                      type="text"
                      value={duration}
                      onChange={(e) => setDuration(e.target.value)}
                      placeholder="Select Duration"
                      className="mt-[4px] bg-transparent font-['Rubik',sans-serif] font-bold text-[13px] leading-[16px] text-[#100c08] placeholder:text-[#100c08] focus:outline-none w-full"
                    />
                  </div>
                </label>
              </div>

              <button
                type="submit"
                className="w-full lg:w-[98px] h-[54px] bg-[#0e3c8a] hover:bg-[#0b2f6d] transition-colors rounded-[10px] font-['Rubik',sans-serif] font-bold text-[18px] leading-[18px] tracking-[0.54px] text-white shrink-0 cursor-pointer"
              >
                Search
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: Hero Image & Social Strip */}
        <div className="relative flex items-center justify-center lg:justify-end w-full lg:w-[500px] shrink-0">
          <div className="relative w-[360px] sm:w-[440px] lg:w-[469px] h-[420px] sm:h-[500px] lg:h-[547px] overflow-hidden rounded-[12px]">
            <img
              src="/images/12042dc56ad10558.png"
              alt="Travel and Explore Destinations"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right Social Strip */}
          <div className="hidden xl:flex flex-col items-center gap-[28px] absolute right-[-10px] top-[110px]">
            <img
              src="/images/fd0b0bd53e251c56.svg"
              alt=""
              className="w-[18px] h-[20px]"
            />
            <div className="bg-[#ece4d7] flex flex-col gap-[36px] items-center py-[32px] px-[8px] rounded-[8px]">
              <a href="#" aria-label="Social link">
                <img
                  src="/images/ece8458918c14203.svg"
                  alt=""
                  className="w-[13px] h-[20px]"
                />
              </a>
              <a href="#" aria-label="Social link">
                <img
                  src="/images/428f0c14f8fc7555.svg"
                  alt=""
                  className="w-[13px] h-[20px]"
                />
              </a>
              <a href="#" aria-label="Social link">
                <img
                  src="/images/6b8a0eefaa85f560.svg"
                  alt=""
                  className="w-[13px] h-[20px]"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
