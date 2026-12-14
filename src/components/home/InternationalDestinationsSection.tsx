import Link from "next/link";

const DESTINATIONS = [
  {
    name: "Thailand",
    subtitle: "Bangkok · Phuket · Islands",
    image: "/images/b0f262130dd76c78.png",
    badge: "30+ Tours",
  },
  {
    name: "Dubai",
    subtitle: "Burj Khalifa · Desert Safari",
    image: "/images/c9a699600725b52a.png",
    badge: "25+ Tours",
  },
  {
    name: "Malaysia",
    subtitle: "Kuala Lumpur · Langkawi",
    image: "/images/1c5c9ebb559216f1.png",
    badge: "20+ Tours",
  },
];

export default function InternationalDestinationsSection() {
  return (
    <section className="w-full bg-white pt-[54px] pb-[60px]">
      <div className="max-w-[1280px] mx-auto px-[24px] lg:px-[82px] flex flex-col items-center gap-[24px]">
        {/* Heading */}
        <div className="flex flex-col items-center justify-center gap-[3px] text-center w-full">
          <p className="font-['Jost',sans-serif] font-bold text-[14px] leading-[18px] text-[#f4b400] uppercase">
            INTERNATIONAL TOURS
          </p>
          <h2 className="font-['Rubik',sans-serif] font-semibold text-[36px] leading-[44px] text-[#100c08]">
            Explore International Destinations
          </h2>
          <p className="font-['Jost',sans-serif] font-bold text-[16px] leading-[24px] text-[#707070]">
            Thailand · Dubai · Malaysia
          </p>
        </div>

        {/* 3 Destination Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[20px] w-full">
          {DESTINATIONS.map((dest) => (
            <Link
              key={dest.name}
              href="/tours"
              className="group bg-[#eaf3fb] hover:bg-[#dcebfa] transition-colors rounded-[5px] px-[20px] py-[22px] min-h-[170px] flex items-center justify-between gap-[16px]"
            >
              <div className="flex flex-col gap-[6px]">
                <span className="inline-block bg-[#0e3c8a]/10 text-[#0e3c8a] font-['Rubik',sans-serif] font-bold text-[11px] uppercase tracking-[0.06em] px-[10px] py-[4px] rounded-[4px] w-fit">
                  {dest.badge}
                </span>
                <h3 className="font-['Rubik',sans-serif] font-bold text-[24px] leading-[30px] text-[#100c08] mt-[4px]">
                  {dest.name}
                </h3>
                <p className="font-['Jost',sans-serif] font-semibold text-[14px] leading-[20px] text-[#707070]">
                  {dest.subtitle}
                </p>
              </div>
              <div className="w-[84px] h-[84px] rounded-[8px] overflow-hidden shrink-0 border-2 border-white shadow-sm">
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
