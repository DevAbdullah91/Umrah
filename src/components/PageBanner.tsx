import Link from "next/link";

interface PageBannerProps {
  title: string;
  subtitle: string;
  breadcrumb: string;
}

export default function PageBanner({
  title,
  subtitle,
  breadcrumb,
}: PageBannerProps) {
  return (
    <section className="relative w-full bg-[#081a2e] py-[72px] overflow-hidden">
      <img
        src="/images/eaaf5d815691dd9e.png"
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-50 pointer-events-none"
      />
      <div className="relative max-w-[1280px] mx-auto px-[24px] lg:px-[82px] text-center">
        <p className="font-['Jost',sans-serif] font-bold text-[14px] uppercase tracking-[0.12em] text-[#f4b400]">
          <Link href="/" className="hover:underline">
            Home
          </Link>{" "}
          / {breadcrumb}
        </p>
        <h1 className="font-['Rubik',sans-serif] font-extrabold text-[40px] lg:text-[48px] leading-[1.2] text-white pt-[10px]">
          {title}
        </h1>
        <p className="font-['Jost',sans-serif] font-bold text-[17px] leading-[28px] text-white/75 max-w-[680px] mx-auto pt-[12px]">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
