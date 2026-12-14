"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageBanner from "@/components/PageBanner";

export default function BookPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1">
        <PageBanner
          title="Book Your Journey"
          subtitle="Reserve your Umrah, Hajj, international tour, or visa package with Joyland Travel & Tours."
          breadcrumb="Book Your"
        />

        <section className="max-w-[820px] mx-auto px-[24px] py-[80px]">
          {submitted ? (
            <div className="bg-[#eaf3fb] border border-[#0e3c8a]/20 rounded-[12px] p-[40px] text-center">
              <h2 className="font-['Rubik',sans-serif] font-bold text-[28px] text-[#0e3c8a]">
                Booking Request Received
              </h2>
              <p className="font-['Jost',sans-serif] font-bold text-[16px] text-[#787878] pt-[12px]">
                Thank you for choosing Joyland Travel &amp; Tours. Our travel
                specialist will reach out shortly at your provided contact
                details, or call us directly at +92 334 3761321.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-[24px] bg-[#0e3c8a] text-white font-['Rubik',sans-serif] font-bold px-[28px] py-[12px] rounded-[6px] cursor-pointer"
              >
                Submit Another Request
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="bg-white border border-[#dee7f1] rounded-[16px] p-[32px] shadow-sm space-y-[20px]"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-[20px]">
                <div>
                  <label className="block font-['Rubik',sans-serif] font-bold text-[14px] text-[#100c08] mb-[6px]">
                    Full Name
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="Enter your full name"
                    className="w-full h-[46px] px-[14px] rounded-[8px] border border-[#100c0826] font-['Jost',sans-serif] text-[15px] focus:outline-none focus:border-[#0e3c8a]"
                  />
                </div>
                <div>
                  <label className="block font-['Rubik',sans-serif] font-bold text-[14px] text-[#100c08] mb-[6px]">
                    Phone Number
                  </label>
                  <input
                    required
                    type="tel"
                    placeholder="+92 300 0000000"
                    className="w-full h-[46px] px-[14px] rounded-[8px] border border-[#100c0826] font-['Jost',sans-serif] text-[15px] focus:outline-none focus:border-[#0e3c8a]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-[20px]">
                <div>
                  <label className="block font-['Rubik',sans-serif] font-bold text-[14px] text-[#100c08] mb-[6px]">
                    Service Type
                  </label>
                  <select className="w-full h-[46px] px-[14px] rounded-[8px] border border-[#100c0826] font-['Jost',sans-serif] text-[15px] bg-white focus:outline-none focus:border-[#0e3c8a]">
                    <option>Umrah Package</option>
                    <option>Hajj Package</option>
                    <option>International Tour</option>
                    <option>Domestic Tour</option>
                    <option>E-Visa Processing</option>
                    <option>Overseas Employment</option>
                  </select>
                </div>
                <div>
                  <label className="block font-['Rubik',sans-serif] font-bold text-[14px] text-[#100c08] mb-[6px]">
                    Preferred Travel Month
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., March 2026"
                    className="w-full h-[46px] px-[14px] rounded-[8px] border border-[#100c0826] font-['Jost',sans-serif] text-[15px] focus:outline-none focus:border-[#0e3c8a]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-['Rubik',sans-serif] font-bold text-[14px] text-[#100c08] mb-[6px]">
                  Additional Notes
                </label>
                <textarea
                  rows={4}
                  placeholder="Number of travelers, preferred hotel category, or special requests..."
                  className="w-full p-[14px] rounded-[8px] border border-[#100c0826] font-['Jost',sans-serif] text-[15px] focus:outline-none focus:border-[#0e3c8a]"
                />
              </div>

              <button
                type="submit"
                className="w-full h-[50px] bg-[#0e3c8a] hover:bg-[#0b2f6d] transition-colors rounded-[8px] font-['Rubik',sans-serif] font-bold text-[16px] text-white cursor-pointer"
              >
                Confirm Booking Inquiry
              </button>
            </form>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}
