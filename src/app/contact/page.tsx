"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageBanner from "@/components/PageBanner";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1">
        <PageBanner
          title="Contact Us"
          subtitle="Reach out anytime for expert assistance with your travel plans, visas, or pilgrimage bookings."
          breadcrumb="Contact"
        />

        <section className="max-w-[1140px] mx-auto px-[24px] py-[80px] grid grid-cols-1 lg:grid-cols-2 gap-[40px]">
          <div className="space-y-[24px]">
            <h2 className="font-['Rubik',sans-serif] font-semibold text-[32px] text-[#100c08]">
              Get In Touch With Joyland
            </h2>
            <p className="font-['Jost',sans-serif] font-bold text-[16px] leading-[28px] text-[#787878]">
              We&apos;re just a message or phone call away. Visit our Karachi
              office or send us a message below.
            </p>
            <div className="space-y-[16px] font-['Jost',sans-serif] font-bold text-[16px] text-[#100c08]">
              <p>
                <span className="text-[#0e3c8a]">Phone: </span>+92 334 3761321
              </p>
              <p>
                <span className="text-[#0e3c8a]">Email: </span>
                info@joylandtravels.com
              </p>
              <p>
                <span className="text-[#0e3c8a]">Address: </span>
                Office no. 701, 7th Floor, Balad Trade Town 2 (BTC-2), Alamgir
                Road, Bahadurabad, Gulshan-e-Iqbal Town, Karachi, Sindh,
                Pakistan
              </p>
            </div>
          </div>

          <div>
            {sent ? (
              <div className="bg-[#eaf3fb] border border-[#0e3c8a]/20 rounded-[12px] p-[32px] text-center">
                <h3 className="font-['Rubik',sans-serif] font-bold text-[24px] text-[#0e3c8a]">
                  Message Sent!
                </h3>
                <p className="font-['Jost',sans-serif] font-bold text-[15px] text-[#787878] pt-[10px]">
                  Thank you for contacting Joyland Travel &amp; Tours. We will
                  reply shortly.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="bg-white border border-[#dee7f1] rounded-[16px] p-[28px] space-y-[16px]"
              >
                <input
                  required
                  type="text"
                  placeholder="Your Name"
                  className="w-full h-[46px] px-[14px] rounded-[8px] border border-[#100c0826] font-['Jost',sans-serif] text-[15px] focus:outline-none focus:border-[#0e3c8a]"
                />
                <input
                  required
                  type="email"
                  placeholder="Your Email"
                  className="w-full h-[46px] px-[14px] rounded-[8px] border border-[#100c0826] font-['Jost',sans-serif] text-[15px] focus:outline-none focus:border-[#0e3c8a]"
                />
                <textarea
                  required
                  rows={4}
                  placeholder="How can we help you?"
                  className="w-full p-[14px] rounded-[8px] border border-[#100c0826] font-['Jost',sans-serif] text-[15px] focus:outline-none focus:border-[#0e3c8a]"
                />
                <button
                  type="submit"
                  className="w-full h-[48px] bg-[#0e3c8a] hover:bg-[#0b2f6d] transition-colors rounded-[8px] font-['Rubik',sans-serif] font-bold text-[16px] text-white cursor-pointer"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
