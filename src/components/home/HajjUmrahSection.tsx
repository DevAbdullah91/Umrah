import Link from "next/link";

export default function HajjUmrahSection() {
  return (
    <section className="w-full bg-white pt-[58px] pb-[70px]">
      <div className="max-w-[1280px] mx-auto px-[24px] lg:px-[82px] flex flex-col items-center gap-[24px]">
        {/* Heading */}
        <div className="flex flex-col items-center justify-center gap-[4px] text-center w-full">
          <p className="font-['Jost',sans-serif] font-bold text-[14px] leading-[18px] text-[#f4b400] uppercase">
            SACRED JOURNEYS
          </p>
          <h2 className="font-['Rubik',sans-serif] font-semibold text-[38px] leading-[46px] text-[#100c08]">
            Hajj &amp; Umrah Packages
          </h2>
          <p className="font-['Jost',sans-serif] font-bold text-[16px] leading-[24px] text-[#707070]">
            Explore dedicated pilgrimage packages with caring travel support
            from Joyland.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[24px] w-full">
          {/* Umrah Card */}
          <div className="relative bg-white border border-[#dee7f1] rounded-[16px] overflow-hidden flex flex-col">
            <div className="relative h-[200px] w-full rounded-t-[16px] overflow-hidden">
              <img
                src="/images/f50ed6b695492aee.png"
                alt="Umrah — Madinah"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Inset supporting mosque image */}
            <div className="absolute right-[20px] top-[107px] w-[148px] h-[90px] rounded-[10px] border-[3px] border-white overflow-hidden shadow-md">
              <img
                src="/images/6c55052d79a3fa05.png"
                alt="Mosque"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="bg-white px-[22px] py-[14px] flex flex-col gap-[6px] min-h-[170px] justify-center">
              <h3 className="font-['Rubik',sans-serif] font-semibold text-[23px] leading-[28px] text-[#100c08]">
                Umrah Packages
              </h3>
              <p className="font-['Jost',sans-serif] font-bold text-[16px] leading-[24px] text-[#707070]">
                Plan a meaningful Umrah journey with trusted travel support from
                Joyland.
              </p>
              <Link
                href="/visa"
                className="mt-[6px] inline-flex items-center justify-center bg-[#0e3c8a] hover:bg-[#0b2f6d] transition-colors h-[36px] w-[150px] rounded-[8px] font-['Rubik',sans-serif] font-bold text-[14px] leading-[18px] text-white"
              >
                Explore Umrah
              </Link>
            </div>
          </div>

          {/* Hajj Card */}
          <div className="relative bg-white border border-[#dee7f1] rounded-[16px] overflow-hidden flex flex-col">
            <div className="relative h-[200px] w-full rounded-t-[16px] overflow-hidden">
              <img
                src="/images/6661c7790929f9f7.png"
                alt="Hajj — Kaaba"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="bg-white px-[22px] py-[14px] flex flex-col gap-[6px] min-h-[170px] justify-center">
              <h3 className="font-['Rubik',sans-serif] font-semibold text-[23px] leading-[28px] text-[#100c08]">
                Hajj Packages
              </h3>
              <p className="font-['Jost',sans-serif] font-bold text-[16px] leading-[24px] text-[#707070]">
                Prepare for your Hajj pilgrimage with caring guidance at every
                step.
              </p>
              <Link
                href="/visa"
                className="mt-[6px] inline-flex items-center justify-center bg-[#0e3c8a] hover:bg-[#0b2f6d] transition-colors h-[36px] w-[150px] rounded-[8px] font-['Rubik',sans-serif] font-bold text-[14px] leading-[18px] text-white"
              >
                Explore Hajj
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
