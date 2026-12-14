import Link from "next/link";

export default function PromoBannersSection() {
  return (
    <section className="w-full bg-white pt-[110px] pb-[10px]">
      <div className="max-w-[1280px] mx-auto px-[10px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[20px]">
          {/* Left Banner: Domestic Tours 20% Off */}
          <div className="relative h-[265.74px] rounded-[10px] overflow-hidden">
            <img
              src="/images/7d3153f19a15af14.png"
              alt="Domestic Tours"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div
              className="relative h-full w-full flex items-center px-[24px]"
              style={{
                backgroundImage:
                  "linear-gradient(83.25deg, rgb(188, 108, 37) 4.36%, rgba(188, 108, 37, 0.97) 17.8%, rgba(188, 108, 37, 0.95) 28.3%, rgba(188, 108, 37, 0) 62.31%)",
              }}
            >
              <div className="flex flex-col items-start">
                <p className="font-['Satisfy',cursive] text-[20px] leading-[20px] text-white pb-[10px]">
                  Domestic Tours
                </p>
                <h3 className="font-['Rubik',sans-serif] font-bold text-[35px] leading-[35px] text-[#100c08] pb-[8px]">
                  20% Off
                </h3>
                <p className="font-['Rubik',sans-serif] font-semibold text-[18px] leading-[28.8px] text-white pb-[16px]">
                  On group Booking
                </p>
                <Link
                  href="/tours"
                  className="inline-flex items-center justify-center bg-[#0e3c8a] hover:bg-[#0b2f6d] transition-colors h-[36px] px-[18px] rounded-[5px] font-['Rubik',sans-serif] font-bold text-[14px] leading-[14px] tracking-[0.48px] text-white capitalize"
                >
                  View This Trip
                </Link>
              </div>
            </div>
          </div>

          {/* Right Banner: Savings worldwide 40% Off Honeymoon */}
          <div className="relative h-[265px] rounded-[10px] overflow-hidden bg-[#081a2e]">
            <img
              src="/images/d346c5b2e6a10c97.png"
              alt="Honeymoon Savings"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <img
              src="/images/00f59464e9f99530.png"
              alt=""
              className="absolute right-0 top-0 h-full w-[74%] object-cover pointer-events-none"
            />
            <div className="relative h-full w-full flex items-center justify-end pr-[24px]">
              <div className="flex flex-col items-center max-w-[250px] text-center">
                <p className="font-['Satisfy',cursive] text-[20px] leading-[20px] text-white">
                  Savings worldwide
                </p>
                <h5 className="font-['Rubik',sans-serif] font-semibold text-[25px] leading-[35px] text-white pt-[5px] pb-[15px]">
                  Up to{" "}
                  <span className="font-bold text-[35px] leading-[49px] text-[#fbb03b]">
                    40%
                  </span>{" "}
                  Off Honeymoon.
                </h5>
                <Link
                  href="/tours"
                  className="inline-flex items-center justify-center bg-[#0e3c8a] hover:bg-[#0b2f6d] transition-colors h-[36px] px-[18px] rounded-[30px] font-['Rubik',sans-serif] font-bold text-[14px] leading-[14px] tracking-[0.48px] text-white capitalize"
                >
                  View This Trip
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
