export default function WelcomeSection() {
  const checklist = [
    "Travel Alerts and Registration",
    "Travel Documentation",
    "Health and Medical Security",
    "Transportation Security",
  ];

  return (
    <section className="w-full bg-white pt-[120px] pb-[40px]">
      <div className="max-w-[1280px] mx-auto px-[24px] lg:px-[70px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[40px] items-center">
          {/* Left Content */}
          <div className="px-[12px]">
            <h2 className="font-['Rubik',sans-serif] font-semibold text-[38px] leading-[45.6px] text-[#100c08]">
              Welcome To{" "}
              <span className="text-[#f4b400]">Joyland Travel &amp; Tours</span>{" "}
              And Find Some Amazing Tour.
            </h2>
            <p className="font-['Jost',sans-serif] font-bold text-[17px] leading-[30.6px] tracking-[0.51px] text-[#787878] pt-[25px]">
              Welcome to Joyland Travel &amp; Tours! Explore our selection of
              amazing tours and embark on unforgettable adventures around the
              globe.
            </p>

            {/* Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-[20px] gap-x-[16px] pt-[40px]">
              {checklist.map((item) => (
                <div key={item} className="flex items-center gap-[8px]">
                  <img
                    src="/images/51eeb03cd3ef71aa.svg"
                    alt=""
                    className="w-[9px] h-[20px] shrink-0"
                  />
                  <span className="font-['Jost',sans-serif] font-bold text-[17px] leading-[23.8px] tracking-[0.51px] text-[#100c08]">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* 2 Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-[24px] pt-[45px]">
              <div className="relative bg-[#00579f1a] backdrop-blur-[32px] rounded-[10px] px-[25px] py-[17px] h-[118px] flex items-center gap-[14px] overflow-hidden">
                <img
                  src="/images/c75be07bfcf31bcb.svg"
                  alt=""
                  className="size-[50px] shrink-0"
                />
                <div className="flex flex-col">
                  <div className="flex items-baseline font-['Rubik',sans-serif] text-[36px] leading-[36px] text-[#0e3c8a]">
                    <span className="font-semibold">0</span>
                    <span className="font-bold">M</span>
                  </div>
                  <p className="font-['Jost',sans-serif] font-bold text-[16px] leading-[22px] text-[#100c08] pt-[4px]">
                    Happy Travelers - Since 2026
                  </p>
                </div>
                <img
                  src="/images/25560c1044d5f8be.svg"
                  alt=""
                  className="absolute right-[10px] top-0 w-[29px] h-[37px]"
                />
              </div>

              <div className="relative bg-[#00579f1a] backdrop-blur-[32px] rounded-[10px] px-[25px] py-[17px] h-[118px] flex items-center gap-[14px] overflow-hidden">
                <img
                  src="/images/e4605815d0d13dc4.svg"
                  alt=""
                  className="size-[50px] shrink-0"
                />
                <div className="flex flex-col">
                  <div className="flex items-baseline font-['Rubik',sans-serif] text-[36px] leading-[36px] text-[#0e3c8a]">
                    <span className="font-semibold">0</span>
                    <span className="font-bold">K</span>
                  </div>
                  <p className="font-['Jost',sans-serif] font-bold text-[16px] leading-[22px] text-[#100c08] pt-[4px]">
                    Tour Success - Since 2026
                  </p>
                </div>
                <img
                  src="/images/2088d873f66517f5.svg"
                  alt=""
                  className="absolute right-[10px] top-0 w-[29px] h-[37px]"
                />
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="flex justify-center">
            <div className="w-full max-w-[475px] h-[560px] lg:h-[633px] rounded-[12px] overflow-hidden">
              <img
                src="/images/b21f0a359c67d56c.png"
                alt="Joyland Travel & Tours"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
