"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageBanner from "@/components/PageBanner";

const FAQS = [
  {
    q: "How long does e-visa processing take?",
    a: "Standard e-visa processing for destinations like Nepal, Malaysia, and Turkey typically takes 7–10 working days with 60 days validity.",
  },
  {
    q: "Do you offer customized Umrah & Hajj packages?",
    a: "Yes, we provide flexible Umrah and Hajj packages tailored to your family size, preferred Makkah/Madinah hotel proximity, and travel dates.",
  },
  {
    q: "Can I reschedule or modify my tour booking?",
    a: "Yes! We offer flexible booking options so you can reschedule or modify your trip with ease, subject to airline and hotel policy.",
  },
  {
    q: "Where is Joyland Travel & Tours located?",
    a: "Our office is at Office no. 701, 7th Floor, Balad Trade Town 2 (BTC-2), Alamgir Road, Bahadurabad, Gulshan-e-Iqbal Town, Karachi, Sindh, Pakistan.",
  },
];

export default function FaqsPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1">
        <PageBanner
          title="Frequently Asked Questions"
          subtitle="Find quick answers about our Umrah & Hajj packages, visa processing, and tour bookings."
          breadcrumb="FAQs"
        />

        <section className="max-w-[820px] mx-auto px-[24px] py-[80px] space-y-[16px]">
          {FAQS.map((faq, i) => {
            const isOpen = openIdx === i;
            return (
              <div
                key={faq.q}
                className="border border-[#dee7f1] rounded-[10px] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : i)}
                  className="w-full px-[24px] py-[18px] flex items-center justify-between text-left bg-white hover:bg-[#f8fafc] cursor-pointer"
                >
                  <span className="font-['Rubik',sans-serif] font-bold text-[18px] text-[#100c08]">
                    {faq.q}
                  </span>
                  <span className="text-[#0e3c8a] font-bold text-[22px] leading-none">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen && (
                  <div className="px-[24px] pb-[18px] font-['Jost',sans-serif] font-bold text-[16px] leading-[26px] text-[#787878]">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </section>
      </main>
      <Footer />
    </div>
  );
}
