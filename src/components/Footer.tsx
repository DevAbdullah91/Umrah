import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative w-full bg-[#081a2e] text-white overflow-hidden">
      {/* Background texture */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgb(8, 26, 46) 0%, rgb(8, 26, 46) 100%)",
        }}
      >
        <img
          src="/images/d41a617fa4b4d14a.png"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative max-w-[1280px] mx-auto px-[82px]">
        {/* Main Footer Columns */}
        <div className="pt-[88px] pb-[72px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[36px]">
          {/* Col 1: CTA */}
          <div className="flex flex-col items-start">
            <div className="h-[72px] flex items-center">
              <Link href="/" className="flex flex-col">
                <span className="font-['Rubik',sans-serif] font-extrabold text-[24px] tracking-[-0.02em] text-white">
                  JOYLAND
                </span>
                <span className="font-['Jost',sans-serif] font-semibold text-[12px] uppercase tracking-[0.14em] text-[#f4b400]">
                  Travel &amp; Tours
                </span>
              </Link>
            </div>
            <h3 className="font-['Rubik',sans-serif] font-semibold text-[30px] leading-[48px] text-white capitalize pt-[16px] pb-[25px] max-w-[261px]">
              Want to Take Tour Packages?
            </h3>
            <Link
              href="/book"
              className="inline-flex items-center justify-center bg-[#f4b400] hover:bg-[#e0a500] transition-colors h-[46px] px-[30px] rounded-[5px] font-['Rubik',sans-serif] font-semibold text-[16px] leading-[16px] tracking-[0.48px] text-white capitalize shadow-[0_4px_4px_rgba(0,0,0,0.25)]"
            >
              Book A Tour
            </Link>
          </div>

          {/* Col 2: Quick Link */}
          <div className="flex flex-col items-start lg:pl-[24px]">
            <h5 className="font-['Rubik',sans-serif] font-semibold text-[20px] leading-[20px] tracking-[0.66px] text-white/80">
              Quick Link
            </h5>
            <ul className="flex flex-col gap-[10px] pt-[20px]">
              <li>
                <Link
                  href="/about"
                  className="font-['Jost',sans-serif] text-[16px] leading-[20px] tracking-[0.32px] text-white/60 hover:text-white transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/tours"
                  className="font-['Jost',sans-serif] text-[16px] leading-[20px] tracking-[0.32px] text-white/60 hover:text-white transition-colors"
                >
                  Destinations
                </Link>
              </li>
              <li>
                <Link
                  href="/tours"
                  className="font-['Jost',sans-serif] text-[16px] leading-[20px] tracking-[0.32px] text-white/60 hover:text-white transition-colors"
                >
                  Tour Package
                </Link>
              </li>
              <li>
                <Link
                  href="/faqs"
                  className="font-['Jost',sans-serif] text-[16px] leading-[20px] tracking-[0.32px] text-white/60 hover:text-white transition-colors"
                >
                  Blogs
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="font-['Jost',sans-serif] text-[16px] leading-[20px] tracking-[0.32px] text-white/60 hover:text-white transition-colors"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact Info */}
          <div className="flex flex-col items-start">
            <div>
              <div className="flex items-center gap-[7px] pb-[10px]">
                <img
                  src="/images/b3197b134158ba3e.svg"
                  alt=""
                  className="w-[18px] h-[20px]"
                />
                <h5 className="font-['Rubik',sans-serif] font-semibold text-[20px] leading-[20px] tracking-[0.66px] text-white/80">
                  More Inquiry
                </h5>
              </div>
              <a
                href="tel:+923343761321"
                className="font-['Jost',sans-serif] text-[16px] leading-[32px] tracking-[0.48px] text-white/60 hover:text-white transition-colors"
              >
                +92 334 3761321
              </a>
            </div>

            <div className="pt-[26px]">
              <div className="flex items-center gap-[7px] pb-[10px]">
                <img
                  src="/images/d39931b270dbfc9c.svg"
                  alt=""
                  className="w-[18px] h-[20px]"
                />
                <h5 className="font-['Rubik',sans-serif] font-semibold text-[20px] leading-[20px] tracking-[0.66px] text-white/80">
                  Send Mail
                </h5>
              </div>
              <a
                href="mailto:info@joylandtravels.com"
                className="font-['Jost',sans-serif] text-[16px] leading-[30px] tracking-[0.48px] text-white/60 hover:text-white transition-colors"
              >
                info@joylandtravels.com
              </a>
            </div>

            <div className="pt-[28px]">
              <div className="flex items-center gap-[7px]">
                <img
                  src="/images/d1d323a266565482.svg"
                  alt=""
                  className="w-[18px] h-[20px]"
                />
                <h5 className="font-['Rubik',sans-serif] font-semibold text-[20px] leading-[20px] tracking-[0.66px] text-white/80">
                  Address
                </h5>
              </div>
              <address className="not-italic font-['Jost',sans-serif] text-[16px] leading-[32px] tracking-[0.48px] text-white/60 pt-[12px] max-w-[260px]">
                Office no. 701, 7th Floor, Balad Trade Town 2 (BTC-2), Alamgir
                Road, Bahadurabad, Gulshan-e-Iqbal Town, Karachi, Sindh,
                Pakistan
              </address>
            </div>
          </div>

          {/* Col 4: We Are Here & Payment Partner */}
          <div className="flex flex-col items-start">
            <h5 className="font-['Rubik',sans-serif] font-semibold text-[20px] leading-[20px] tracking-[0.66px] text-white/80">
              We Are Here
            </h5>
            <p className="font-['Jost',sans-serif] text-[16px] leading-[28px] text-white/50 pt-[20px]">
              We&apos;re here to help—reach out anytime for expert assistance
              with your travel plans. we&apos;re just a message or phone call
              away. Contact us today and let us make your travel experience
              truly memorable!
            </p>
            <div className="pt-[35px]">
              <h5 className="font-['Rubik',sans-serif] font-semibold text-[20px] leading-[20px] tracking-[0.66px] text-white/80">
                Payment Partner
              </h5>
              <div className="flex items-center gap-[20px] pt-[20px]">
                <img
                  src="/images/228ae441c0898574.svg"
                  alt="Visa"
                  className="w-[36px] h-[25px]"
                />
                <img
                  src="/images/ad3ded34f296d114.svg"
                  alt="Stripe"
                  className="w-[37px] h-[25px]"
                />
                <img
                  src="/images/1a43552518c9ee3e.svg"
                  alt="PayPal"
                  className="w-[37px] h-[25px]"
                />
                <img
                  src="/images/c8abb1c3aa5c6dc0.svg"
                  alt="Woo"
                  className="w-[36px] h-[25px]"
                />
                <img
                  src="/images/1c0798fb2f478b60.svg"
                  alt="Skrill"
                  className="w-[37px] h-[25px]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="border-t border-white/10 py-[20px] flex flex-col md:flex-row items-center justify-between gap-[16px]">
          <div className="flex items-center gap-[20px]">
            <a
              href="#"
              aria-label="Facebook"
              className="size-[24px] rounded-[12px] border border-white/50 flex items-center justify-center hover:border-white transition-colors"
            >
              <img
                src="/images/1e8ea319542ef696.png"
                alt="Facebook"
                className="w-[12px] h-[17px] object-cover"
              />
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="size-[24px] rounded-[12px] border border-white/50 flex items-center justify-center hover:border-white transition-colors"
            >
              <img
                src="/images/ac32b8b3d55be11c.png"
                alt="Instagram"
                className="size-[15px] object-cover"
              />
            </a>
            <a
              href="#"
              aria-label="LinkedIn"
              className="size-[24px] rounded-[12px] border border-white/50 flex items-center justify-center hover:border-white transition-colors"
            >
              <img
                src="/images/99b47b6d045e2fd4.png"
                alt="LinkedIn"
                className="size-[14px] object-cover"
              />
            </a>
          </div>

          <p className="font-['Rubik',sans-serif] font-light text-[14px] tracking-[0.42px] text-white/50 text-center">
            ©Copyright 2026 Joyland Travel &amp; Tours | Design By{" "}
            <span className="font-semibold text-white underline">
              Nexe-Agent
            </span>
          </p>

          <div className="flex items-center gap-[35px]">
            <Link
              href="/privacy-policy"
              className="font-['Jost',sans-serif] font-medium text-[15px] leading-[15px] text-white/60 hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="font-['Jost',sans-serif] font-medium text-[15px] leading-[15px] text-white/60 hover:text-white transition-colors"
            >
              Terms &amp; Condition
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
