"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Visa", href: "/visa" },
  { label: "Overseas Employment", href: "/services" },
  { label: "Tours", href: "/tours" },
  { label: "Book Your", href: "/book" },
  { label: "Faqs", href: "/faqs" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="w-full bg-white sticky top-0 z-50 shadow-[0_1px_0_rgba(16,12,8,0.06)]">
      {/* Top Navy Bar */}
      <div className="w-full h-[49px] bg-[#0e3c8a]" />

      {/* Main Navigation Row */}
      <div className="max-w-[1280px] mx-auto h-[76px] flex items-center justify-between px-[24px] lg:px-[48px]">
        <div className="flex items-center gap-[32px]">
          <Link href="/" className="flex items-center gap-[8px] shrink-0">
            <span className="font-['Rubik',sans-serif] font-extrabold text-[18px] tracking-[-0.02em] text-[#0e3c8a]">
              JOYLAND
            </span>
            <span className="font-['Jost',sans-serif] font-semibold text-[12px] uppercase tracking-[0.08em] text-[#f4b400]">
              Travel &amp; Tours
            </span>
          </Link>

          <nav className="hidden lg:flex items-center">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-[15px] py-[25px] font-['Rubik',sans-serif] font-normal text-[15px] leading-[30px] capitalize whitespace-nowrap transition-colors ${
                    isActive
                      ? "text-[#0077cc]"
                      : "text-[#100c08] hover:text-[#0077cc]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right Inquiry CTA */}
        <a
          href="tel:+923343761321"
          className="flex items-center gap-[20px] shrink-0"
        >
          <div className="relative w-[28px] h-[30px] shrink-0">
            <img
              src="/images/6349cee56c4dd8cf.svg"
              alt="Phone"
              className="w-[28px] h-[28px] mt-[2px]"
            />
          </div>
          <div className="flex flex-col items-start">
            <span className="font-['Rubik',sans-serif] font-medium text-[14px] leading-[14px] text-[#100c08] whitespace-nowrap">
              To More Inquiry
            </span>
            <span className="font-['Rubik',sans-serif] font-normal text-[18px] leading-[22px] text-[#f4b400] mt-[3px] whitespace-nowrap">
              +92 334 3761321
            </span>
          </div>
        </a>
      </div>
    </header>
  );
}
