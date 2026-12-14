const STATS = [
  {
    icon: "/images/b839dbe1d5b69a59.svg",
    value: "1.5K+",
    label: "Happy Traveller",
  },
  {
    icon: "/images/cdaaa91d1d89b5ad.svg",
    value: "1.5K+",
    label: "Tour Success",
  },
  {
    icon: "/images/7341a7bcbba23d4a.svg",
    value: "41.8%",
    label: "Positives Reviews",
  },
  {
    icon: "/images/74e3d6d40ceacf6c.svg",
    value: "23+",
    label: "Travel Guide",
  },
];

export default function StatsBannerSection() {
  return (
    <section className="relative w-full mt-[110px] py-[90px] overflow-hidden">
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <img
          src="/images/8c5382dd714c61a1.png"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#100c0899]" />
      </div>

      <div className="relative max-w-[1140px] mx-auto px-[24px]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[24px]">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="backdrop-blur-[2px] bg-[#ffffff26] rounded-[10px] p-[20px] flex flex-col items-center text-center"
            >
              <img
                src={stat.icon}
                alt=""
                className="size-[50px] object-contain"
              />
              <p className="font-['Rubik',sans-serif] font-bold text-[35px] leading-[35px] text-white pt-[20px]">
                {stat.value}
              </p>
              <p className="font-['Jost',sans-serif] font-bold text-[16px] leading-[22px] text-white/60 pt-[4px]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
